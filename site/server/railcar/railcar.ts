import { ViewModel } from "vlserver";
import { Capture, Railcar } from "../managed/database";
import { RailcarModelSummaryModel, RailcarModelViewModel } from "./model";
import { CompanySummaryModel } from "../company/company";
import { StorageContainerSummaryModel } from "../storage/storage-contaiuner";
import { GraffitiSummaryModel } from "../graffiti/graffiti";
import { CaptureViewModel } from "../capture/capture";
import { CouplerViewModel } from "./coupler";
import { MaintenanceSummaryModel } from "../maintenace/maintenace";
import { RailcarComissionViewModel, RailcarWithdrawalViewModel } from "./storage";
import { RailcarCargoLoadViewModel } from "./cargo";
import { TractionViewModel } from "./traction";
import { RailcarActionViewModel } from "./action";

export class RailcarSummaryModel extends ViewModel<Railcar> {
	id;
	tag;

	givenName;
	runningNumber;

	model: RailcarModelSummaryModel;
	captures: RailcarSummaryCaptureModel[];
}

export class RailcarSummaryCaptureModel extends ViewModel<Capture> {
	id;
}

export class CaptureRailcarSummaryModel extends ViewModel<Railcar> {
	id;
	tag;

	givenName;
	runningNumber;

	model: RailcarModelSummaryModel;
}

export class CaptureRailcarViewModel extends CaptureViewModel {
	railcar: CaptureRailcarSummaryModel;
}

export class GraffitiRailcarViewModel extends RailcarSummaryModel {
	graffitis: GraffitiSummaryModel[];
}

export class RailcarViewModel extends RailcarSummaryModel {
	aquired;
	note;

	model: RailcarModelViewModel;

	owner: CompanySummaryModel;
	operator: CompanySummaryModel;
	manufacturer: CompanySummaryModel;

	storageContainer: StorageContainerSummaryModel;
	captures: CaptureViewModel[];
	graffitis: GraffitiSummaryModel[];

	headCoupler: CouplerViewModel;
	tailCoupler: CouplerViewModel;

	maintenanceJobs: MaintenanceSummaryModel[];

	comissions: RailcarComissionViewModel[];
	withdrawals: RailcarWithdrawalViewModel[];

	cargoLoads: RailcarCargoLoadViewModel[];

	tractionActors: TractionViewModel[];
	actions: RailcarActionViewModel[];
}
