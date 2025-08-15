const endDate  = new Date("October 31 , 2024 01:00:00").getTime();
const startDate = new Date().getTime();



let x = setInterval(function updateTimer(){
    const currentDate = new Date().getTime();
    const distanceCovered = currentDate - startDate;
    const distancePending = endDate - currentDate;

    //calculate days, min, hrs, secs

    // 1 day = 24 * 60 * 60 * 1000 ms
    // 1 day in ms = 24 * 60 * 60 * 1000
    // 1 hr in ms = 60 * 60 * 1000
    // 1 min in ms = 60 * 1000
    // 1 sec in ms = 1000
    const days =Math.floor( distancePending / (24 * 60 * 60 * 1000)); 
    const hrs = Math.floor((distancePending % (24 * 60 * 60 * 1000) / (60 * 60 * 1000)));
    const mins = Math.floor((distancePending % (60 * 60 * 1000)) / (60 * 1000));
    const secs = Math.floor((distancePending % (60 * 1000)) / (1000));


    //populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("min").innerHTML = mins;
    document.getElementById("sec").innerHTML = secs;

    //calculate width % for progress bar
    const totDistance = endDate - startDate;
    const percentageDistance = (distanceCovered / totDistance) * 100;

    //set width for progress bar
    document.getElementById("progress-bar").style.width = percentageDistance + "%";

    if(distancePending < 0){
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
    }
},1000);