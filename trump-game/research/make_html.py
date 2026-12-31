"""Bygger handelsebank.html av JSON-filerna: python3 make_html.py"""
import json,os
d=os.path.dirname(os.path.abspath(__file__)); L=lambda n:json.load(open(f'{d}/{n}.json',encoding='utf8'))
ev=[{k:v for k,v in e.items() if k!='raw_ids'} for e in L('events')]
D=json.dumps({'events':ev,'posts':L('posts'),'files':L('files_affair'),'style':L('style')},ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
open(f'{d}/handelsebank.html','w',encoding='utf8').write(open(f'{d}/template.html',encoding='utf8').read().replace('/*DATA*/',D))
