import { Component } from "@acryps/page";
import { RailcarSummaryModel } from "../../managed/services";
import { Filter, Filtering } from "../filter";
import { FilterContext } from "../filter/context";
import { RailcarCollectionItemComponent } from "./railcar";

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
				{this.filter.reduce(this.railcars).map(railcar => new RailcarCollectionItemComponent(railcar))}
			</ui-list>
		</ui-railcars>;
	}
}
