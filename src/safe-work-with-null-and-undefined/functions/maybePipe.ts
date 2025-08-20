import { pipe } from "../../composition/functions/pipe";
import { maybe } from "./maybe";

export function maybePipe(...fns: Array<(arg: any) => any>) {
    return <T, R>(value: T): R | null => {
        const safeFns = fns.map((fn) => maybe(fn));
        return pipe(value, ...(safeFns as [(arg: any) => any])) as R | null;
    }
}

