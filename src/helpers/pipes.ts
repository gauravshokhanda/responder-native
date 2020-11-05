import { format, parseJSON } from 'date-fns';

export const SIMPLE_FORMAT = 'MM/dd/yy';
export const URL_FORMAT = "yyyy-MM-dd'T'HH:mmXX";
export const DATE_QUERY_FORMAT = 'yyyy-MM-dd';
export const TIME = 'HH:mm:ss aa';
export const TEXT = 'EEE, MMM. do, yyyy';
export const date = (dateFormat: string) => (d?: Date): string => (d ? format(parseJSON(d), dateFormat) : '');

export const currency = (n: number): string => (n !== undefined && n !== null ? `$${n.toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',')}` : '');
export const currencyParts = (n: number): string[] =>
    n
        .toFixed(2)
        .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',')
        .split('.');

export const splitIDs = (nums?: string): string[] => {
    if (nums === undefined) return [];
    const matches = nums.match(/[a-zA-Z0-9]+/g);
    if (matches) {
        return Array.from(matches);
    } else {
        return [];
    }
};

export const prettyNum = (n: number | string): string => (typeof n === 'number' ? n.toString() : n).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',');

export const prettyConst = (str: string) =>
    str
        .replace('_', ' ')
        .split(' ')
        .map((s) => s.toLocaleLowerCase())
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ');
