function cal()
{
    let yr;
    let mon;
    let day;

    let cdday = parseInt(cd.value.slice(8,10),10);
    let cdmon = parseInt(cd.value.slice(5,7),10); 
    let cdyr = parseInt(cd.value.slice(0,4),10);  
    console.log('current date',cdday,cdmon,cdyr);

    let bdday = parseInt(bd.value.slice(8,10),10);
    let bdmon = parseInt(bd.value.slice(5,7),10); 
    let bdyr = parseInt(bd.value.slice(0,4),10);  
    console.log('birth date',bdday,bdmon,bdyr);

    if(cdday>=bdday)
    {
        day=cdday-bdday;
    }
    else
    {
        day=(cdday + new Date(cdyr,cdmon,-1,0).getDate()) - bdday;
        cdmon--;
    }
    if(cdmon>=bdmon)
    {
        mon=cdmon-bdmon;
    }
    else
    {
        mon=cdmon + 12 - bdmon;
        cdyr--;
    }
    yr=cdyr-bdyr;
    if(yr<0)
    {
        aget.innerHTML="Arree your not even born";
    }
    else{
        aget.innerHTML=yr + " years  " + mon + " months  " + day + " days";
    }
}
