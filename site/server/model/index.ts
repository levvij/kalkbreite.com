import { Service } from "vlserver";
import { DbContext, UicIdentifierIndexLetter } from "../managed/database";
import { RailcarModelSummaryModel, RailcarModelViewModel } from "../railcar/model";
import { RailcarSummaryModel } from "../railcar/railcar";
import { UicIdentifierClassViewModel, UicIdentifierIndexLetterViewModel } from "./uic-identifier";
import { RailcarModelPreviewModel } from "./preview";

export class RailcarModelService extends Service {
	constructor(
		private database: DbContext
	) {
		super();
	}

	async getModels() {
		return RailcarModelPreviewModel.from(
			this.database.views.railcarModelPreview
		);
	}

	async getModel(tag: string) {
		return new RailcarModelViewModel(
			await this.database.railcarModel
				.first(model => model.tag.valueOf() == tag)
		)
	}

	list() {
		return RailcarModelSummaryModel.from(
			this.database.railcarModel
				.orderByAscending(model => model.name)
		)
	}

	async getRailcars(modelId: string) {
		return RailcarSummaryModel.from(
			this.database.railcar
				.where(railcar => railcar.modelId == modelId)
				.orderByAscending(railcar => railcar.tag)
		)
	}

	async getUicClasses() {
		return UicIdentifierClassViewModel.from(
			this.database.uicIdentifierClass
				.orderByAscending(identifier => identifier.code)
		);
	}

	async getUicIndexLetters(localeId: string) {
		return UicIdentifierIndexLetterViewModel.from(
			this.database.uicIdentifierIndexLetter
				.where(identifier => identifier.uicLocaleId == null || identifier.uicLocaleId == localeId)
				.orderByAscending(identifier => identifier.code)
		);
	}
}
