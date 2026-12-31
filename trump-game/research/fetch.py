import subprocess,sys,os,json,time
out=sys.argv[1]
T=[f"Timeline of the first Trump presidency ({y} Q{q})" for y in (2017,2018,2019) for q in (1,2,3,4)]
T+=[f"Timeline of the first Trump presidency (2020 Q{q})" for q in (1,2,3)]+["Timeline of the first Trump presidency (2020 Q4–January 2021)"]
T+=[f"Timeline of the second Trump presidency ({y} Q{q})" for y in (2025,2026) for q in (1,2,3,4)]
T+=["Donald Trump","Donald Trump 2024 presidential campaign","Social media use by Donald Trump","Indictments against Donald Trump","Epstein files","Epstein Files Transparency Act","Relationship of Donald Trump and Jeffrey Epstein","Proposed United States acquisition of Greenland","Tariffs in the second Trump administration","Truth Social","Prosecution of Donald Trump in New York","FBI search of Mar-a-Lago","First Trump tariffs","2026 United States elections","2026 Iran war","2026 United States intervention in Venezuela","Greenland crisis"]
for t in T:
    r=subprocess.run(["curl","-sL","-m","60","-A","research-script/1.0","-G","https://en.wikipedia.org/w/index.php","--data-urlencode","title="+t,"--data-urlencode","action=raw"],capture_output=True)
    b=r.stdout
    if b[:9].lower()==b"#redirect":
        t2=b.decode().split("[[")[1].split("]]")[0].split("#")[0]; print("redirect",t,"->",t2)
        b=subprocess.run(["curl","-sL","-m","60","-A","research-script/1.0","-G","https://en.wikipedia.org/w/index.php","--data-urlencode","title="+t2,"--data-urlencode","action=raw"],capture_output=True).stdout
    open(os.path.join(out,t.replace("/","_")+".wiki"),"wb").write(b); print(len(b),t); time.sleep(1)
