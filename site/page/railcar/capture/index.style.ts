import { alignItems, child, display, fontFamily, gap, height, justifyContent, marginBottom, marginInline, marginLeft, marginRight, overflowX, padding, paddingInline, rem, vh } from "@acryps/style";
import { pageGutter, pageSpacing, tagFont } from "../../index.style";
import { clickable } from "../../shared/interaction";
import { boxed, boxedOversize, boxedOversizeInverse } from "../../shared/boxed";
import { collection } from "../../shared/collection";

export const capturesStyle = () => child('ui-captures') (
	boxed(),

	child('ui-hint') (
		display('block'),
		marginBottom(pageSpacing),
		padding(pageSpacing),
	),

	child('ui-captures') (
		display('block'),

		child('ui-capture') (
			display('block'),
			marginBottom(pageGutter),

			child('ui-header') (
				display('flex'),
				justifyContent('space-between'),
				padding(pageGutter),

				alignItems('center'),
				gap(pageGutter),

				child('ui-railcar') (
					display('flex'),
					gap(pageGutter),

					clickable(),

					child('ui-tag') (
						fontFamily(tagFont)
					)
				),

				child('ui-detail') (
					display('flex'),
					gap(pageGutter),
					marginLeft('auto')
				)
			),

			child('ui-image') (
				display('block'),
				marginInline(boxedOversize),
				paddingInline(boxedOversizeInverse),

				overflowX('auto'),

				child('img') (
					height(vh(25))
				)
			)
		)
	)
)
