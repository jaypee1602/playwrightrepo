import { PopoverPanelProps } from "../../atomic/popover/popover.component";

export class FilterMenuConfig {
    type: string;
    width: PopoverPanelProps["width"];

    resetLabel: string = "Reset";
    submitLabel: string = "Submit";
    searchable: boolean = false;

    onReset: () => void | undefined;

    constructor({
        resetLabel = "Reset",
        submitLabel = "Submit",
        searchable = false,
        onReset = undefined,
    }: {
        submitLabel?: string;
        resetLabel?: string;
        searchable?: boolean;
        onReset: () => void;
    }) {
        this.onReset = onReset;
        this.resetLabel = resetLabel;
        this.submitLabel = submitLabel;
        this.searchable = searchable;
    }
}