import { flow } from "../../composition/functions/flow";
import { maybe } from "./maybe";

export function maybeFlow(...fns: Array<(arg: any) => any>) {
    return <T, R>(value: T): R | null => {
        const safeFns = fns.map((fn) => maybe(fn));
        return flow(...(safeFns as [(arg: any) => any]))(value) as R | null;
    }
};