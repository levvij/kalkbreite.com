import { ViewModel } from "vlserver";
import { RailcarModelPreviewView } from "../managed/database";

export class RailcarModelPreviewModel extends ViewModel<RailcarModelPreviewView> {
	id;

	name;
	uicIdentifier;
	lastCaptures;

	count;
}
