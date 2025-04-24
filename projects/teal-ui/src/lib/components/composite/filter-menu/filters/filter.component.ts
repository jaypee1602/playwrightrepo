import { FilterMenuConfig } from "../filter-menu.interface";

export abstract class TealUIFilterComponent<T, C extends FilterMenuConfig> {

    resetLabel: string;
    submitLabel: string;

    value: T;
    filter: C;

    submit: (value: T) => void;

    constructor(filter: C, value: T, submit: (value: T) => void) {
        this.filter = filter;
        this.value = value;
        this.submit = submit;

        this.submitLabel = filter.submitLabel ?? "Submit";
        this.resetLabel = filter.resetLabel ?? "Reset";
    }
}