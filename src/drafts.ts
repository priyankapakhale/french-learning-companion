import {useState,useEffect} from 'react';
export function useDraft<T>(key:string,initial:T){const [value,set]=useState<T>(()=>{try{const raw=localStorage.getItem(key);return raw===null?initial:JSON.parse(raw) as T}catch{return initial}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{/* browser storage unavailable */}},[key,value]);return [value,set] as const}
