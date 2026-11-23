import { Component } from "@acryps/page";
import { RailcarSummaryModel } from "../../managed/services";
import { lengthIncludingCouplersIcon, tractionIcon } from "../../.built/icons";
import { LiveLayout } from "../layout/live";

export class RailcarCollectionItemComponent extends Component {
	liveLayout = LiveLayout.get();

	constructor(
		private railcar: RailcarSummaryModel
	) {
		super();
	}

	async onload() {
		await this.liveLayout.ready();

		this.liveLayout.subscribe(() => this.update(), this);

		this.update();
	}

	render() {
		const position = this.liveLayout.railcarPosition(this.railcar.id);

		return <ui-railcar ui-href={`/railcar/${this.railcar.tag}`}>
			<ui-header>
				<ui-detail>
					<ui-running-number>
						{this.railcar.runningNumber}
					</ui-running-number>

					<ui-name>
						{this.railcar.givenName || this.railcar.model?.name || '-'}
					</ui-name>
				</ui-detail>

				<ui-tag>
					{this.railcar.tag}
				</ui-tag>
			</ui-header>

			<img src={`/capture/railcar/${this.railcar.id}`} loading='lazy' />

			<ui-footer>
				{!!this.railcar.model?.lengthIncludingCouplers && <ui-length>
					{lengthIncludingCouplersIcon()} {this.railcar.model.lengthIncludingCouplers.toFixed(1)}m
				</ui-length>}

				{position && <ui-location>
					{position.head.section.name} @ {Math.round(position.head.offset)}m
				</ui-location>}
			</ui-footer>
		</ui-railcar>;
	}
}
