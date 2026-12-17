// A custom EventEmitter class that enforces types.

// This code is mostly inspired by this reference:
// https://blog.makerx.com.au/a-type-safe-event-emitter-in-node-js/

// maps event name -> callback type definition
export type EventMap = { [k: string]: (...args: any[]) => any; };

export class EventEmitter<TEventMap extends EventMap> {
    // maps event name -> list of callbacks
    private listeners: {
        [TEventName in keyof TEventMap]?: TEventMap[TEventName][];
    } = {};

    // connects a callback to this event emitter
    public on<TEventName extends keyof TEventMap>(event: TEventName, fn: TEventMap[TEventName]): void {
        (this.listeners[event] ||= []).push(fn);
    }

    // disconnects a callback from this event emitter
    // does NOT error if the given callback is not listening to the event
    public off<TEventName extends keyof TEventMap>(event: TEventName, fn: TEventMap[TEventName]): void {
        if (this.listeners[event]){
            const idx: number = this.listeners[event]?.indexOf(fn);
            if (idx > -1){
                this.listeners[event].splice(idx, 1);
            }
        }
    }

    // emits data to all of the event listeners.
    public emit<TEventName extends keyof TEventMap>(event: TEventName, ...args: Parameters<TEventMap[TEventName]>): void {
        if (this.listeners[event]){
            for (const fn of this.listeners[event]){
                fn(...args);
            }
        }
    }
}
