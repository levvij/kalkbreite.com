import { alignItems, border, child, em, lineHeight, px, display, fontFamily, gap, height, justifyContent, marginBottom, marginInline, marginLeft, marginRight, overflowX, padding, paddingBlock, paddingInline, rem, vh } from "@acryps/style";
import { pageGutter, pageSpacing, tagFont } from "../../index.style";
import { clickable } from "../../shared/interaction";
import { boxed, boxedOversize, boxedOversizeInverse } from "../../shared/boxed";
import { collection } from "../../shared/collection";

export const capturesStyle = () => child('ui-captures') (
	boxed(),

	child('ui-hint') (
		display('block'),
		marginBottom(pageSpacing),
		paddingBlock(pageSpacing),
	),

	child('ui-captures') (
		display('block'),

		child('ui-capture') (
			display('block'),
			marginBottom(pageGutter),

			child('ui-header') (
				display('flex'),
				justifyContent('space-between'),
				paddingBlock(pageGutter),

				alignItems('center'),
				gap(pageGutter),

				child('ui-railcar') (
					display('flex'),
					alignItems('center'),
					gap(pageGutter),

					clickable(),

					child('ui-tag') (
						padding(em(0.125), em(0.25)),
						border(px(2), 'solid', 'currentColor'),

						fontFamily(tagFont),
						lineHeight(1)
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
