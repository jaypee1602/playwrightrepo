import { PopoverPanelProps } from "../../atomic/popover/popover.component";

export class FilterMenuConfig {
    type: string;
    width: PopoverPanelProps["width"];

    reset: string = "Reset";
    searchable: boolean = false;

    onReset: () => void | undefined;

    constructor({
        reset = "Reset",
        searchable = false,
        onReset = undefined,
    }: {
        reset?: string;
        searchable?: boolean;
        onReset: () => void;
    }) {
        this.onReset = onReset;
        this.reset = reset;
        this.searchable = searchable;
    }
}