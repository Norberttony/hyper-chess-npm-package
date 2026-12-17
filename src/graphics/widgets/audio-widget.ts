import type { Move } from "../../game/board/move.js";
import type { BoardGraphics } from "../board-graphics.js";
import { BoardWidget } from "./board-widget.js";

// Whenever a move, capture, or something important happens, a sound occurs.

const AUDIO = {
    move:           "sounds/move.mp3",
    capture:        "sounds/capture.mp3"
};

// this is a certified goofy solution.
// audio is "buffered" because of a delay when the request for the audio is issued. This acts as a
// cache. Even though the browser automatically caches audio...? eh.
const bufferedAudio = {
    [AUDIO.move]: new Audio(AUDIO.move),
    [AUDIO.capture]: new Audio(AUDIO.capture)
};

export class AudioWidget extends BoardWidget {
    constructor(boardgfx: BoardGraphics){
        super(boardgfx);

        boardgfx.on("single-scroll", (pv, v, ui) => {
            const isForward = v.prev === pv;
            // only play audio if move scrolling is going forward by exactly 1
            if (v.type === "move" && isForward)
                makeNoise(v.move);
        });
    }
}

function playAudio(src: string): void {
    if (bufferedAudio[src]){
        bufferedAudio[src].load();
        bufferedAudio[src].play();
    }else{
        (new Audio(src)).play();
    }

    bufferedAudio[src] = new Audio(src);
    bufferedAudio[src].load();
}

function makeNoise(move: Move): void {
    if (move && move.captures.length > 0)
        playAudio(AUDIO.capture);
    else
        playAudio(AUDIO.move);
}
