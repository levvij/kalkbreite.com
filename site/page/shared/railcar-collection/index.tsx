import { Component } from "@acryps/page";
import { RailcarSummaryModel } from "../../managed/services";
import { Filter, Filtering } from "../filter";
import { FilterContext } from "../filter/context";
import { lengthIncludingCouplersIcon } from "../../.built/icons";

export class RailcarCollectionComponent extends Component {
	constructor(
		private railcars: RailcarSummaryModel[],
		private filter: FilterContext<RailcarSummaryModel> = FilterContext.empty()
	) {
		super();

		filter.onChange = () => this.update();
	}

	render() {
		return <ui-railcars>
			<ui-filters>
				{this.filter.filters}
			</ui-filters>

			<ui-list>
				{this.filter.reduce(this.railcars).map(railcar => <ui-railcar ui-href={`/railcar/${railcar.tag}`}>
					<ui-header>
						<ui-detail>
							<ui-running-number>
								{railcar.runningNumber}
							</ui-running-number>

							<ui-name>
								{railcar.givenName || railcar.model?.name || '-'}
							</ui-name>
						</ui-detail>

						<ui-tag>
							{railcar.tag}
						</ui-tag>
					</ui-header>

					<img src={`/capture/railcar/${railcar.id}`} loading='lazy' />

					<ui-footer>
						{!!railcar.model?.lengthIncludingCouplers && <ui-length>
							{lengthIncludingCouplersIcon()} {railcar.model.lengthIncludingCouplers.toFixed(1)}m
						</ui-length>}

						<ui-location>

						</ui-location>
					</ui-footer>
				</ui-railcar>)}
			</ui-list>
		</ui-railcars>;
	}
}
