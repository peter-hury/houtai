import { useState } from "react";

const resolveValue = (e:any) => e?.target?.value ?? e

export function useModel(value: any) {
    const [state, setState] = useState(value);
    const bindState = {
        value: state,
        oninput: (e: any) => setState(resolveValue(e)),
        onChange: (e: any) => setState(resolveValue(e))
    };
    return [state, bindState, setState] as const;
}
