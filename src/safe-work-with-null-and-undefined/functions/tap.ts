import { pipe } from "../../composition/functions/pipe";

export function tap <T>(fn: (val: T) => void): (val: T) => T {
    return (value: T): T=> {
        fn(value);
        return value;
    }
};


const result = pipe(
  10,
  (n: number) => n * 2,
  tap(value => console.log(`Current value is: ${value}`)),      
  (n: number) => n + 5 
);

