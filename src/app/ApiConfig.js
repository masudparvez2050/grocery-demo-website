import axios from 'axios';
import { API_URL } from '../config';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default axios.create({
    baseURL : API_URL,
    headers : {
        "Content-Type":"application/json",
    }
});
