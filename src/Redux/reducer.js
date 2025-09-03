import { INACRIMENT,DICRIMENT } from "./action";

const initialstate = {
    count: 0
};

export function reducer (state = initialstate, action ) {
    switch (action.type) {
        case INACRIMENT : 
        return {count:state.count+1};

        case DICRIMENT : 
        return {count:state.count-1};

        default:
        return state
    }
}
