import { Middleware } from '../hooks/enhancereducer.hook';
import { IAction } from './store.types';

export const logger: (title: string) => Middleware<unknown, IAction> = (title: string) => (state, dispatch) => (next) => (action) => {
    if (process.env.NODE_ENV === 'production') {
        return next(action);
    } else {
        console.group(`${title} ${action.type}${action.loadStep ? ` ${action.loadStep}` : ''}`);
        console.groupCollapsed('Previous State');
        console.log(state);
        console.groupEnd();
        console.groupCollapsed('Action');
        console.log(action);
        console.groupEnd();
        const newState = next(action);
        console.groupCollapsed('Next State');
        console.log(newState);
        console.groupEnd();
        console.groupEnd();
        return newState;
    }
};

// export const loggedReducer = <S, A extends IAction = IAction>(reducer: (state: S, action: A) => S, title: string) => {
//     if (process.env.NODE_ENV === 'production') {
//         return reducer;
//     } else {
//         return (state: S, action: A): S => {
//             console.group(title, action.type);
//             console.groupCollapsed('Previous State');
//             console.log(state);
//             console.groupEnd();
//             console.groupCollapsed('Action');
//             console.log(action);
//             console.groupEnd();
//             const newState = reducer(state, action);
//             console.groupCollapsed('Next State');
//             console.log(newState);
//             console.groupEnd();
//             console.groupEnd();
//             return newState;
//         };
//     }
// };

// export function useSelector<S, T extends any[]>(useContextState: () => S, select: (state: S) => T) {
//     const state: S = useContextState();
//     const selections = select(state);
//     return useMemo(() => {
//         return selections;
//     }, [selections]);
// }
