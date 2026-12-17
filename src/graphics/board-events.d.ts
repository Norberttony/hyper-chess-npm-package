import type { VariationMove, VariationNode } from "../game/variations-board/variation.ts";

export type BoardEventMap = {
    "player-names": (whiteName: string | undefined, blackName: string | undefined) => void;
    "load-fen": (fen: string) => void;
    "single-scroll": (prevVariation: VariationNode, variation: VariationNode, userInput: boolean) => void;
    "result": (turn: Side, termination: string, winner: Side, variation: VariationMove) => void;
    "change-variation": (variation: VariationNode) => void;
    "delete-variation": (variation: VariationMove) => void;
    "new-variation": (variation: VariationMove) => void;
    "flip": () => void;
    "annotation": (variation: VariationMove) => void;
}
