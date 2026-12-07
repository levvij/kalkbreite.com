import { Component } from "@acryps/page";
import { Layout, SectionPosition } from "@packtrack/layout";
import { Snapshot, TrainChain } from "@packtrack/train";
import { findMessageType, Message, MonitorTrainPositionMessage, MonitorTrainSpeedPermitMessage, TypedMessage } from "@packtrack/protocol";
import { LayoutLoader } from "./loader";
import { LastTrainHeadPositionViewModel, TrainService } from "../../managed/services";

// tracks the live state of the layout (the train chain received over the monitor socket) in a single
// place, so every component showing a train or railcar's position shares one socket and one chain
export class LiveLayout {
	private static instance: LiveLayout;

	static get() {
		return this.instance ??= new LiveLayout();
	}

	layout: Layout;
	chain: TrainChain;

	// trains that have not (yet) reported a live position fall back to their last reported position
	lastKnownPositions = new Map<string, LastTrainHeadPositionViewModel>();

	private socket: WebSocket;
	private listeners = new Set<{ listener: () => void, component?: Component }>();
	private loaded: Promise<void>;

	private constructor() {
		this.loaded = this.connect();
	}

	// resolves once the layout and the last reported positions have loaded; the live socket keeps updating in the background
	ready() {
		return this.loaded;
	}

	private async connect() {
		this.layout = await LayoutLoader.load();

		for (let position of await new TrainService().getLastTrainPositions()) {
			this.lastKnownPositions.set(position.trainIdentifier, position);
		}

		this.socket = new WebSocket(`${location.protocol.replace('http', 'ws')}//${location.host}/monitor/listen`);

		const router = this.createMessageRouter();

		this.socket.onmessage = event => {
			const snapshotDocument = new DOMParser().parseFromString(event.data, 'application/xml');
			this.chain = Snapshot.import(snapshotDocument.querySelector('snapshot'), this.layout);
			this.chain.dump();

			this.notify();

			this.socket.onmessage = async event => {
				const buffer = new Uint8Array(await (event.data as Blob).arrayBuffer());
				const message = Message.from(buffer);

				const type = findMessageType(message);

				if (!type) {
					console.warn(`message type '${message.route.join('/')}' not found`);

					return;
				}

				const handler = router.get(type);

				if (!handler) {
					console.warn(`message type '${message.route.join('/')}' not supported`);

					return;
				}

				handler(message);
				this.notify();
			};
		};
	}

	private createMessageRouter() {
		const router = new Map<any, (message: TypedMessage) => void>();

		router.set(MonitorTrainSpeedPermitMessage, message => {
			const train = this.chain.trains.find(train => train.identifier == message.headers.train);

			train.permit(
				+message.headers.speed,
				new Date(message.headers.issued as string)
			);
		});

		router.set(MonitorTrainPositionMessage, message => {
			const train = this.chain.trains.find(train => train.identifier == message.headers.train);
			const section = this.findSection(message.headers['position-section'] as string);

			if (!train || !section) {
				return;
			}

			train.locate(
				new SectionPosition(section, +message.headers['position-offset'], train.reversed),
				0,
				train.reversed,
				new Date(message.headers['position-time'] as string)
			);
		});

		return router;
	}

	private findSection(domainName: string) {
		return this.layout.allDistricts
			.flatMap(district => district.sections)
			.find(section => section.domainName == domainName);
	}

	// subscribe to any change of the live train chain; returns an unsubscribe function
	//
	// if a component is given, it is automatically unsubscribed once it is no longer rendered,
	// so components don't each need to manage their own cleanup
	subscribe(listener: () => void, component?: Component) {
		const entry = { listener, component };
		this.listeners.add(entry);

		return () => this.listeners.delete(entry);
	}

	private notify() {
		for (let entry of [...this.listeners]) {
			if (entry.component && !document.contains(entry.component.rootNode)) {
				this.listeners.delete(entry);

				continue;
			}

			entry.listener();
		}
	}

	// head/tail of a train, live if it is currently tracked, falling back to its last reported position otherwise
	trainPosition(identifier: string) {
		const last = this.lastKnownPositions.get(identifier);
		const label = last?.label ?? identifier;

		const train = this.chain?.trains.find(train => train.identifier == identifier);

		if (train) {
			return { head: train.head.nominal, tail: train.tail.nominal, label };
		}

		const section = last && this.findSection(last.section);

		if (!section) {
			return null;
		}

		const head = new SectionPosition(section, last.offset, last.reversed);
		let tail = head;

		// advance may extend beyond rail end, fall back to the head
		try {
			tail = head.advance(-last.coupledLength);
		} catch {}

		return { head, tail, label };
	}

	// current position of a railcar, resolved through the train it is currently coupled into
	//
	// railcar.train is not reliable here: Snapshot.import never actually sets it
	// (the <railcar> xml node carries no "train" attribute, so the importer's
	// `train: () => train` default is skipped entirely), so membership is checked
	// through the train's own railcars list instead
	railcarPosition(railcarId: string) {
		const train = this.chain?.trains.find(train => train.railcars.some(railcar => railcar.identifier == railcarId));

		if (!train) {
			return null;
		}

		return this.trainPosition(train.identifier);
	}
}
