import { ViewModel } from "vlserver";
import { RailcarAction } from "../managed/database";

export class RailcarActionViewModel extends ViewModel<RailcarAction> {
	id;

	action;
	name;
	detail;

	activation;
	dccFunctionNumber;

	orderIndex;
}
