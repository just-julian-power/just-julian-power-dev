
//inspired by https://github.com/staeke/minimal-html-parser

import {htmlDecode} from './htmlDecoder.mjs';

const RE_END_TAG_OR_SPACE = /[\s>/]/;
const SELF_CLOSING_TAGS = [
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
];

/**@enum {number} */
export const NodeType = Object.freeze({
    ELEMENT: 0,
    TEXT: 1,
    COMMENT: 2,
    DOCTYPE: 3,
});

export class Node {

    /**@type {string}*/ name;
    /**@type {Number}*/ type;
    /**@type {Node[]} */child_arr = [];

    constructor(_name, _type, _child_arr){
        this.name = _name;
        this.type = _type;
        this.child_arr = _child_arr;
    }
}



export class Node {

}