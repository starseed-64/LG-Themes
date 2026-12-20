// Each recipe returns find/replace patches against LG's stock Home launcher QML (webOS 4.5).
// Anchors are the smallest unique snippets of the stock files; LG Injector refuses to apply a theme
// if any anchor matches a different number of times than `count`.

const P = (file, find, replace, count = 1) => ({ file, find, replace, count });

const GLOBAL_STYLE = 'AppInitializer/GlobalStyle.qml';
const SYSTEM_PROPS = 'AppInitializer/SystemProperties.qml';
const MAIN_RIBBON = 'Containers/Main/MainRibbon.qml';
const LAUNCH_POINT = 'Containers/Main/LaunchPoint.qml';
const APP_TILE = 'Containers/Main/AppTile.qml';
const UNIFIED_TILE = 'Containers/Main/UnifiedTile.qml';
const UNIFIED_APP_TILE = 'Containers/Main/UnifiedAppTile.qml';
const RELATED_LIST = 'Containers/Sub/RelatedList.qml';

const RIBBON_BACKDROP = `    Rectangle {
        anchors.fill: editableArea
        color: "#181818"
        opacity: 0.7
    }
`;
const APP_ICON_OPEN = `    Image {

        id: appIcon
`;
const APP_ICON_TAIL = `        anchors.horizontalCenterOffset: 0
        cache: false
`;
const LIST_BACKGROUND_COLOR = `        id: listBackground

        width: parent.width
        height: parent.height
        color: "#121212"
`;
const LIST_BACKGROUND_END = `        anchors.bottomMargin: -height
        visible: !uiController.isEditMode
    }
`;
const POP_OUT_OFFSET = '                anchors.verticalCenterOffset: -style.popUp.height\n';
const POP_PROPERTIES = '                properties: "anchors.horizontalCenterOffset, anchors.verticalCenterOffset"';
const TITLE_COLOR = '        color: interfaces.utils.calculateTextColor(bgColor)';
const TITLE_ANCHOR = `        anchors.bottom: root.bottom
        anchors.bottomMargin: 10
        font.pixelSize: 25
`;
const TITLE_VISIBLE = '        visible: root.anchors.verticalCenterOffset === -style.popUp.height\n';
const UNIFIED_LIST_OPEN = `    ListView {

        id: unifiedList
`;

const q = (c) => JSON.stringify(c);

export function accent(color) {
  return [
    P(GLOBAL_STYLE, 'property color focused: "#cf0652"', `property color focused: ${q(color)}`),
    P(GLOBAL_STYLE, 'property color focusColor: "#cf0652"', `property color focusColor: ${q(color)}`),
  ];
}

export function systemTiles(color) {
  return [P(SYSTEM_PROPS, '"iconColor": "#181818"', `"iconColor": ${q(color)}`, 4)];
}

export function ribbonBackdrop(color, opacity) {
  return [P(MAIN_RIBBON, RIBBON_BACKDROP, RIBBON_BACKDROP.replace('"#181818"', q(color)).replace('0.7', String(opacity)))];
}

// Replaces the full-width bar behind the tiles with arbitrary QML (a fade, a floating dock, ...).
export function ribbonBackground(qml) {
  return [P(MAIN_RIBBON, RIBBON_BACKDROP, qml)];
}

export function fadeBackground({ color = '#000000', strength = 0.88, extend = 260 }) {
  const hex = color.replace('#', '');
  const a = (v) => Math.round(v * 255).toString(16).padStart(2, '0');
  return `    Rectangle {
        anchors.left: editableArea.left
        anchors.right: editableArea.right
        anchors.bottom: editableArea.bottom
        height: editableArea.height + ${extend}
        gradient: Gradient {
            GradientStop { position: 0.0; color: "#00${hex}" }
            GradientStop { position: 0.5; color: "#${a(strength * 0.7)}${hex}" }
            GradientStop { position: 1.0; color: "#${a(strength)}${hex}" }
        }
    }
`;
}

export function tileColors({ normal, focused }) {
  return [P(LAUNCH_POINT, '        color: root.objData.iconColor\n', `        color: launchPoint.hasFocus ? ${q(focused)} : ${q(normal)}\n`)];
}

export function transparentTiles() {
  return [
    P(LAUNCH_POINT, '        color: root.objData.iconColor\n', '        color: "transparent"\n'),
    P(UNIFIED_TILE, '        color: root.objData.iconColor\n', '        color: "transparent"\n'),
    P(LAUNCH_POINT, '        active: root.state === "pop-out"\n', '        active: false\n'),
    P(UNIFIED_TILE, '        active: root.state === "pop-out"\n', '        active: false\n'),
  ];
}

export function titleColor(color) {
  return [P(APP_TILE, TITLE_COLOR, `        color: ${q(color)}`)];
}

export function previewRow(color) {
  return [P(RELATED_LIST, LIST_BACKGROUND_COLOR, LIST_BACKGROUND_COLOR.replace('"#121212"', q(color)))];
}

export function roundedIcons(radiusRatio = 0.24) {
  return [
    P(APP_TILE, APP_ICON_OPEN, `    Rectangle {
        id: lgtIconMask
        width: appIcon.width
        height: appIcon.height
        radius: Math.round(appIcon.width * ${radiusRatio})
        visible: false
    }

${APP_ICON_OPEN}`),
    P(APP_TILE, APP_ICON_TAIL, `${APP_ICON_TAIL}        layer.enabled: true
        layer.effect: OpacityMask { maskSource: lgtIconMask }
`),
  ];
}

export function straightTiles() {
  return [P(GLOBAL_STYLE, 'property real angle: 9.462//10', 'property real angle: 0')];
}

export function tileWidth(px) {
  return [P(GLOBAL_STYLE, 'property int normalWidth: 140', `property int normalWidth: ${px}`)];
}

export function appIconSize(px) {
  return [P(GLOBAL_STYLE, '                return 115;', `                return ${px};`)];
}

export function iconOffset(px) {
  return [P(APP_TILE, '        anchors.verticalCenterOffset: -5\n', `        anchors.verticalCenterOffset: ${px}\n`)];
}

export function systemIconOffset(px) {
  return [P(UNIFIED_APP_TILE, '        anchors.verticalCenterOffset: -10\n        anchors.horizontalCenterOffset: -10\n', `        anchors.verticalCenterOffset: ${px}\n        anchors.horizontalCenterOffset: -10\n`)];
}

export function focusScale(scale) {
  return [
    P(LAUNCH_POINT, POP_OUT_OFFSET, `${POP_OUT_OFFSET}                scale: ${scale}\n`),
    P(LAUNCH_POINT, POP_PROPERTIES, `${POP_PROPERTIES.slice(0, -1)}, scale"`, 2),
  ];
}

export function titleBelowIcon({ size = 21, gap = 10 } = {}) {
  return [P(APP_TILE, TITLE_ANCHOR, `        anchors.top: appIcon.bottom
        anchors.topMargin: ${gap}
        font.pixelSize: ${size}
`)];
}

export function hideTileTitle() {
  return [P(APP_TILE, TITLE_VISIBLE, '        visible: false\n')];
}

// The stock ScrollText marquee draws a second copy of the title when moved off its slanted anchor,
// so layout themes hide it and draw one plain label for the focused app instead.
export function focusLabel({ color = '#ffffff', size = 20, gap = 10 } = {}) {
  return [
    ...hideTileTitle(),
    P(APP_TILE, APP_ICON_OPEN, `    Text {
        z: 3
        width: Math.max(root.width + 60, 200)
        anchors.horizontalCenter: appIcon.horizontalCenter
        anchors.top: appIcon.bottom
        anchors.topMargin: ${gap}
        horizontalAlignment: Text.AlignHCenter
        elide: Text.ElideRight
        color: ${q(color)}
        font.pixelSize: ${size}
        font.family: fontManager.museoSans_Medium.family
        visible: root.hasFocus && !entry.isRecentTile
        text: root.onScreen ? (entry.title || "") : ""
    }

${APP_ICON_OPEN}`),
  ];
}

export function noRecentBackground() {
  return [P(APP_TILE, '    sourceItem: onScreen && uiController.mainRibbonReady ? bgLoader.item : null', '    sourceItem: null')];
}

export function focusUnderline({ color = '#ffffff', width = 36, height = 4, gap = 12 }) {
  return [P(APP_TILE, APP_ICON_OPEN, `    Rectangle {
        width: ${width}
        height: ${height}
        radius: ${height / 2}
        color: ${q(color)}
        anchors.horizontalCenter: appIcon.horizontalCenter
        anchors.top: appIcon.bottom
        anchors.topMargin: ${gap}
        visible: root.hasFocus
    }

${APP_ICON_OPEN}`)];
}

export function cards({ size, color, focusColor, border, glow, offset = -5 }) {
  return [P(APP_TILE, APP_ICON_OPEN, `    Rectangle {
        id: lgtCard
        width: ${size}
        height: ${size}
        anchors.centerIn: parent
        anchors.verticalCenterOffset: ${offset}
        color: root.hasFocus ? ${q(focusColor)} : ${q(color)}
        border.width: root.hasFocus ? 3 : 0
        border.color: ${q(border)}
    }

    Rectangle {
        width: lgtCard.width
        height: 24
        anchors.top: lgtCard.bottom
        anchors.topMargin: 6
        anchors.horizontalCenter: lgtCard.horizontalCenter
        visible: root.hasFocus
        gradient: Gradient {
            GradientStop { position: 0.0; color: ${q(`#8c${glow.replace('#', '')}`)} }
            GradientStop { position: 1.0; color: ${q(`#00${glow.replace('#', '')}`)} }
        }
    }

${APP_ICON_OPEN}`)];
}

export function systemCard({ height, color, line, offset = -5, gap = 14 }) {
  return [P(UNIFIED_APP_TILE, UNIFIED_LIST_OPEN, `    Rectangle {
        anchors.left: parent.left
        anchors.right: parent.right
        anchors.rightMargin: ${gap}
        anchors.verticalCenter: parent.verticalCenter
        anchors.verticalCenterOffset: ${offset}
        height: ${height}
        color: ${q(color)}

        Rectangle {
            anchors.left: parent.left
            anchors.right: parent.right
            anchors.bottom: parent.bottom
            height: 3
            color: ${q(line)}
            opacity: 0.6
        }
    }

${UNIFIED_LIST_OPEN}`)];
}

export function neonRibbonLine({ color, thickness = 3, glow = 22 }) {
  const hex = color.replace('#', '');
  return [P(MAIN_RIBBON, RIBBON_BACKDROP, `${RIBBON_BACKDROP}
    Rectangle {
        z: 2
        anchors.left: editableArea.left
        anchors.right: editableArea.right
        anchors.top: editableArea.top
        anchors.topMargin: -${thickness}
        height: ${thickness}
        color: ${q(color)}
        visible: !uiController.isEditMode
    }

    Rectangle {
        z: 2
        anchors.left: editableArea.left
        anchors.right: editableArea.right
        anchors.top: editableArea.top
        height: ${glow}
        visible: !uiController.isEditMode
        gradient: Gradient {
            GradientStop { position: 0.0; color: "#73${hex}" }
            GradientStop { position: 1.0; color: "#00${hex}" }
        }
    }
`)];
}

export function neonPreviewLine({ color, thickness = 2, glow = 30 }) {
  const hex = color.replace('#', '');
  return [P(RELATED_LIST, LIST_BACKGROUND_END, `${LIST_BACKGROUND_END}
    Rectangle {
        anchors.left: listBackground.left
        anchors.right: listBackground.right
        anchors.bottom: listBackground.top
        height: ${thickness}
        color: ${q(color)}
        opacity: listBackground.opacity
        visible: listBackground.visible
    }

    Rectangle {
        anchors.left: listBackground.left
        anchors.right: listBackground.right
        anchors.bottom: listBackground.top
        anchors.bottomMargin: ${thickness}
        height: ${glow}
        opacity: listBackground.opacity
        visible: listBackground.visible
        gradient: Gradient {
            GradientStop { position: 0.0; color: "#00${hex}" }
            GradientStop { position: 1.0; color: "#59${hex}" }
        }
    }
`)];
}

export function focusedTitle({ color = '#ffffff', size = 34, left = 72, top = 18 }) {
  return [P(MAIN_RIBBON, RIBBON_BACKDROP, `${RIBBON_BACKDROP}
    Text {
        z: 2
        anchors.left: editableArea.left
        anchors.leftMargin: ${left}
        anchors.top: editableArea.top
        anchors.topMargin: ${top}
        color: ${q(color)}
        font.pixelSize: ${size}
        font.family: fontManager.museoSans_Light.family
        font.weight: fontManager.museoSans_Light.weight
        visible: !uiController.isEditMode && !uiController.isSubMode
        text: mainList.currentItem && mainList.currentItem.objData ? (mainList.currentItem.objData.title || "") : ""
    }
`)];
}

export const files = { GLOBAL_STYLE, SYSTEM_PROPS, MAIN_RIBBON, LAUNCH_POINT, APP_TILE, UNIFIED_TILE, UNIFIED_APP_TILE, RELATED_LIST };

const MAIN_VIEW = 'Containers/MainView.qml';
const CUSTOM_RIBBON = 'Components/CustomRibbon.qml';

const MAIN_VIEW_RIBBON = `        width: parent.width
        height: style.ribbon.height
        anchors.bottom: parent.bottom
        anchors.bottomMargin: -style.ribbon.hiddenHeight - style.ribbon.height
        opacity: 0
`;
const MAIN_VIEW_SUB_ANCHOR = `        anchors.bottom: main.top
        anchors.bottomMargin: uiController.isHiddenMode ? -height * 2 : (style.subRibbon.displayBottomMargin + item.hoverOffset - 16) * (1 - subLoader.item.scaleFactor)
`;

// Turns the bottom ribbon into a left-hand rail (Netflix style). The whole MainRibbon is rotated 90° so
// LG's list, focus, scrolling and edit logic keep working untouched; icons and labels are turned back
// upright, Up/Down move through the rail and Right jumps into the preview row. The ribbon's own
// show/hide animation (anchors.bottomMargin) is reused to slide the rail in from the left edge.
export function verticalRail({ thickness = 168, pitch = 104, icon = 72, labelSize = 30, labelColor = '#ffffff', previewInset = 40 }) {
  return [
    P(GLOBAL_STYLE, 'property int height: 252//250//heights[heightIndex]', `property int height: ${thickness}`),
    P(MAIN_VIEW, MAIN_VIEW_RIBBON, `        width: parent.height
        height: style.ribbon.height
        anchors.bottomMargin: -style.ribbon.hiddenHeight - style.ribbon.height
        transformOrigin: Item.TopLeft
        rotation: 90
        x: height + anchors.bottomMargin + style.ribbon.hiddenHeight
        y: 0
        opacity: 0
`),
    P(MAIN_VIEW, MAIN_VIEW_SUB_ANCHOR, `        anchors.bottom: parent.bottom
        anchors.bottomMargin: uiController.isHiddenMode ? -height * 2 : ${previewInset} + (style.subRibbon.displayBottomMargin + item.hoverOffset - 16) * (1 - subLoader.item.scaleFactor)
        anchors.left: parent.left
        anchors.leftMargin: Math.max(0, main.x) + 24
`),
    P(MAIN_RIBBON, 'rightEnsureBound: style.screen.width - 40', 'rightEnsureBound: style.screen.height - 40'),
    P(MAIN_RIBBON, '            customEasing: Easing.InOutCubic\n', `            customEasing: Easing.InOutCubic\n            lgtVertical: true\n            onLgtRightPressed: {\n                if (sub && sub.enabled)\n                    sub.forceActiveFocus();\n            }\n`),
    P(MAIN_RIBBON, '                KeyNavigation.up: sub\n', '                KeyNavigation.up: null\n'),
    P(CUSTOM_RIBBON, '    signal autoScrollStop\n', `    signal autoScrollStop\n    signal lgtRightPressed\n    property bool lgtVertical: false\n\n    Keys.onUpPressed: {\n        if (!lgtVertical) { event.accepted = false; return; }\n        leftKeyPressed(event);\n        event.accepted = true;\n    }\n\n    Keys.onDownPressed: {\n        if (!lgtVertical) { event.accepted = false; return; }\n        rightKeyPressed(event);\n        event.accepted = true;\n    }\n`),
    P(CUSTOM_RIBBON, '    Keys.onLeftPressed: {\n', '    Keys.onLeftPressed: {\n        if (lgtVertical) { event.accepted = true; return; }\n'),
    P(CUSTOM_RIBBON, '    Keys.onRightPressed: {\n', '    Keys.onRightPressed: {\n        if (lgtVertical) { lgtRightPressed(); event.accepted = true; return; }\n'),
    P(CUSTOM_RIBBON, '        case Qt.Key_Left:\n        case Qt.Key_Right:\n            longPressTimer.stop();', '        case Qt.Key_Left:\n        case Qt.Key_Right:\n        case Qt.Key_Up:\n        case Qt.Key_Down:\n            longPressTimer.stop();'),
    P(UNIFIED_APP_TILE, '        id: unifiedList\n', `        id: unifiedList\n\n        Keys.onUpPressed: {\n            if (currentIndex > 0) mainList.unifiedListIndex = currentIndex - 1;\n            event.accepted = true;\n        }\n        Keys.onDownPressed: {\n            if (currentIndex < count - 1) {\n                mainList.unifiedListIndex = currentIndex + 1;\n            } else {\n                mainList.currentIndex = 0;\n                mainList.currentItem.forceActiveFocus();\n            }\n            event.accepted = true;\n        }\n        Keys.onLeftPressed: event.accepted = true\n        Keys.onRightPressed: { mainList.lgtRightPressed(); event.accepted = true; }\n`),
    P(UNIFIED_APP_TILE, '                    source: entry.children[index].smallIcon\n', '                    source: entry.children[index].smallIcon\n                    rotation: -90\n'),
    P(UNIFIED_APP_TILE, '        visible: root.anchors.verticalCenterOffset === -style.popUp.height\n', '        visible: false\n'),
    P(UNIFIED_APP_TILE, 'source: Qt.resolvedUrl("../../Components/images/home_system_app_divider.png")', 'source: ""', 2),
    P(APP_TILE, APP_ICON_TAIL, `${APP_ICON_TAIL}        rotation: -90\n`),
    P(APP_TILE, '        visible: !installProgress.visible\n', '        visible: false\n'),
    P(APP_TILE, '        source: entry.isRecentTile && onScreen ? "RecentTitle.qml" : ""\n', '        source: entry.isRecentTile && onScreen ? "RecentTitle.qml" : ""\n        rotation: -90\n'),
    P(APP_TILE, '    Keys.onPressed: {\n        switch(event.key) {\n', `    Keys.onPressed: {\n        switch (event.key) {\n        case Qt.Key_Up:\n            if (mainList.currentIndex <= 0) {\n                mainList.unifiedListIndex = systemProperties.unifiedLaunchPoint[0].children.length - 1;\n                mainList.currentIndex = -1;\n                mainList.headerItem.unified.forceActiveFocus();\n            } else {\n                mainList.leftKeyPressed(event);\n            }\n            event.accepted = true;\n            return;\n        case Qt.Key_Down:\n            mainList.rightKeyPressed(event);\n            event.accepted = true;\n            return;\n        case Qt.Key_Right:\n            mainList.lgtRightPressed();\n            event.accepted = true;\n            return;\n        case Qt.Key_Left:\n            event.accepted = true;\n            return;\n        }\n        switch(event.key) {\n`),
    ...hideTileTitle(),
    P(APP_TILE, APP_ICON_OPEN, `    Item {\n        z: 3\n        anchors.centerIn: appIcon\n        width: appIcon.width\n        height: appIcon.height\n        rotation: -90\n        visible: root.hasFocus && !entry.isRecentTile\n\n        Text {\n            anchors.left: parent.right\n            anchors.leftMargin: 34\n            anchors.verticalCenter: parent.verticalCenter\n            color: ${q(labelColor)}\n            font.pixelSize: ${labelSize}\n            font.family: fontManager.museoSans_Medium.family\n            text: root.onScreen ? (entry.title || "") : ""\n        }\n    }\n\n${APP_ICON_OPEN}`),
  ];
}
