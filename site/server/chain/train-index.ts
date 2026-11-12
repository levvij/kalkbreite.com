import { Coupler } from "@packtrack/train";
import { Application } from "..";
import { DbContext, RailcarAction, RailcarActionActivation } from "../managed/database";
import { ManagedServer } from "../managed/server";

// the director controls all locomotives through this command station
const controllerDevice = 'dcc-ex-mainline';

export const registerTrainIndexInterface = (server: ManagedServer, database: DbContext) => {
	server.app.get('/packtrack/index.rti', async (request, response) => {
		const tags = new Map<string, string>();

		for (let railcar of await database.railcar.toArray()) {
			tags.set(railcar.id, railcar.tag);
		}

		const dccAddresses = new Map<string, number[]>();

		for (let traction of await database.traction.toArray()) {
			if (traction.dccAddress !== null) {
				const addresses = dccAddresses.get(traction.railcarId) ?? [];
				addresses.push(traction.dccAddress);

				dccAddresses.set(traction.railcarId, addresses);
			}
		}

		const actions = new Map<string, RailcarAction[]>();

		for (let action of await database.railcarAction.orderByAscending(action => action.orderIndex).toArray()) {
			const railcarActions = actions.get(action.railcarId) ?? [];
			railcarActions.push(action);

			actions.set(action.railcarId, railcarActions);
		}

		const lines = [
			'<!rti>',
			`<train-index railway=${attribute(Application.layout.name)} version="1">`
		];

		for (let train of Application.trainChain.trains) {
			lines.push(`\t<train name=${attribute(train.identifier)}>`);

			const head = train.head?.nominal;

			if (head) {
				lines.push(`\t\t<head section=${attribute(head.section.domainName)} offset=${attribute(head.offset)} reversed=${attribute(head.reversed)} />`);
			}

			for (let railcar of train.railcars) {
				lines.push(
					'',
					`\t\t<railcar name=${attribute(tags.get(railcar.identifier) ?? railcar.identifier)} length=${attribute(railcar.length)} max-deceleration=${attribute(railcar.maximalDeceleration)} max-speed=${attribute(railcar.maximalSpeed)}>`
				);

				for (let traction of railcar.traction) {
					lines.push(`\t\t\t<traction max-acceleration=${attribute(traction.maximalAcceleration)} max-speed=${attribute(traction.maximalSpeed)} />`);
				}

				for (let address of dccAddresses.get(railcar.identifier) ?? []) {
					lines.push('', `\t\t\t<controller device=${attribute(controllerDevice)} channel=${attribute(address)} />`);
				}

				const couplers: [string, Coupler][] = [['head', railcar.headCoupler], ['tail', railcar.tailCoupler]];

				if (couplers.some(([, coupler]) => coupler)) {
					lines.push('');
				}

				for (let [side, coupler] of couplers) {
					if (coupler) {
						lines.push(`\t\t\t<coupler side="${side}" type=${attribute(slug(coupler.type?.name))} backlash=${attribute(coupler.backlash)} />`);
					}
				}

				const railcarActions = actions.get(railcar.identifier) ?? [];

				if (railcarActions.length) {
					lines.push('', '\t\t\t<actions>');

					for (let action of railcarActions) {
						const element = action.activation == RailcarActionActivation.toggle ? 'toggle' : 'button';

						lines.push(`\t\t\t\t<${element} action=${attribute(action.dccFunctionNumber)} name=${attribute(action.name)} />`);
					}

					lines.push('\t\t\t</actions>');
				}

				lines.push(`\t\t</railcar>`);
			}

			lines.push('\t</train>', '');
		}

		lines.push('</train-index>');

		response.contentType('application/xml');
		response.end(lines.join('\n'));
	});
};

const attribute = (value: string | number | boolean) => `"${`${value ?? ''}`
	.replace(/&/g, '&amp;')
	.replace(/"/g, '&quot;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')}"`;

const slug = (name: string) => (name ?? 'unknown').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
