import { alignItems, aspectRatio, background, backgroundColor, border, borderRadius, child, color, display, em, empty, flexDirection, flexGrow, flexWrap, fontFamily, fontSize, fontWeight, gap, height, justifyContent, justifySelf, lineHeight, LineHeightGlobalStyleProperty, marginBlock, marginBottom, marginLeft, MarginLeftGlobalStyleProperty, marginRight, marginTop, maxHeight, maxWidth, objectFit, objectPosition, overflow, padding, paddingBottom, paddingInline, percentage, position, px, ratio, rem, rotate, scale, Scale, textAlign, textTransform, transform, width, zIndex } from "@acryps/style";
import { captureAspectRatio, captureBackgroundColor, captureRotation, knockoutColor, knockoutContrastColor, pageColor, pageContrastColor, pageGutter, pageSpacing, primaryColor, radius, runningNumberFont, tagFont } from "../../index.style";
import { boxed } from "../../shared/boxed";
import { collection, collectionItem } from "../../shared/collection";
import { clickable } from "../interaction";
import { filtersStyle } from "../filter/index.style";

export const railcarCollectionStyle = () => child('ui-railcars') (
	display('block'),

	filtersStyle(),

	child('ui-list') (
		collection(rem(20)),

		child('ui-railcar') (
			collectionItem(),

			display('flex'),
			flexDirection('column'),
			height(percentage(100)),

			overflow('hidden'),
			backgroundColor(captureBackgroundColor),
			borderRadius(radius),

			clickable(),

			child('ui-header') (
				flexGrow(1),

				position('relative'),
				zIndex(1),

				display('flex'),
				alignItems('flex-start'),
				justifyContent('space-between'),
				gap(rem(0.5)),
				padding(pageGutter),

				marginBottom(rem(-0.5)),

				child('ui-detail') (
					child('ui-running-number') (
						display('block'),
						marginLeft('auto'),
						marginBottom(rem(0.125)),

						fontFamily(runningNumberFont),
						fontSize(rem(0.8))
					),

					child('ui-name') (
						height(em(1.25)),
						maxWidth(percentage(60)),
						overflow('hidden'),

						fontSize(rem(1.25)),
						lineHeight(1)
					)
				),

				child('ui-tag') (
					padding(em(0.125), em(0.25)),
					lineHeight(1),

					fontFamily(tagFont),
					fontSize(rem(1)),
					color(pageContrastColor),
					backgroundColor(pageColor),
					border(px(1), 'solid', pageContrastColor)
				)
			),

			child('img') (
				width(percentage(100)),
				maxHeight(rem(10)),
				backgroundColor(captureBackgroundColor),

				transform(rotate(captureRotation), scale(1.2)),

				objectFit('cover'),
				objectPosition('left')
			),

			child('ui-footer') (
				display('block'),
				gap(pageGutter),
				paddingInline(pageGutter),
				paddingBottom(pageGutter),
				marginTop(rem(2)),

				textAlign('right'),
				fontSize(rem(0.8)),

				child('ui-length') (
					empty() ( display('none') ),

					display('flex'),
					alignItems('center'),
					justifyContent('flex-end'),
					gap(em(0.5))
				),

				child('ui-location') (
					empty() ( display('none') ),

					display('block'),
					marginTop(rem(0.125)),


				)
			)
		)
	)
)
