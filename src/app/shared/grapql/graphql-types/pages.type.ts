import { PageInfo } from "./general.type.type";

export type Paged<T> = {
    edges: Edge<T>[];
    pageInfo: PageInfo;
}

export type Edge<T> = {
    cursor: string;
    node: T;
}