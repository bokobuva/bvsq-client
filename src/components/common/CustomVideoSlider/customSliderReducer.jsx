export const customSliderReducer = (state, action) => {
    switch (action.type) {
        case "MOUSE_DOWN":
            return {
                ...state,
                startX: action.startX,
                scrollLeft: action.scrollLeft,
                isDown: action.isDown,
                sx: action.sx,
            }
        case "MOUSE_UP_OR_LEAVE":
            return {
                ...state,
                sx: action.sx,
                isDown: action.isDown
            }
        default:
            return state;
    }
};