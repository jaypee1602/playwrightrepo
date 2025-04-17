import { FilterMenuConfig } from "../filter-menu.interface";

export abstract class TealUIFilterComponent<T, C extends FilterMenuConfig> {

    reset: string;
    value: T;
    filter: C;

    constructor(filter: C, value: T) {
        this.filter = filter;
        this.reset = filter?.reset ?? "Reset";
        this.value = value;
    }
}