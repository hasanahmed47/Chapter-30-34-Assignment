  function time(){
            let current= new Date()
            document.write(current)
        }

        function month(){
            var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            var now = new Date();
            var themonth = now.getMonth();
            var nameOfmonth = monthNames[themonth]
            alert("Current Month: " + nameOfmonth);
        }


        function day(){
            var daynames=["sun","mon","tue","wed","thu","fri","sat"]
            var now=new Date();
            var getday=now.getDay();
            var nameofday=daynames[getday];
            alert(nameofday)
        }

        function funday(){
            var daynames=["sun","mon","tue","wed","thu","fri","sat"]
            var now=new Date();
            var getday=now.getDay();
            var nameofday=daynames[getday];
            if(nameofday=="sat" || nameofday=="sun"){
                alert("it is a fun day")
            }
            else{
                alert("not fun day")
            }
        }

        function daysofmonth(){
            var now=new Date();
            var getday=now.getDay();
            if(getday>16){
                alert("first fifteen days of the month")
            }
            else if(getday<16){
                alert("last days of the month")
            }
        }

        function minutes(){
            let startofyear=new Date(new Date().getFullYear(), 0,1,0,0,0);

            let now=new Date();
            document.write("current date: " + now);

            let elapsedmilliseconds=now - startofyear;
            document.write("elapsed milliseconds since january: "+elapsedmilliseconds);

            let elapsedminutes=elapsedmilliseconds / (1000*60);
            document.write("elapsed minutes since january: "+elapsedminutes);
        }

        function AmPm(){
            let now= new Date();
            let hour=now.getHours();
            if(hour<12){
                alert("its AM")
            }
            else{
                alert("its PM")
            }
        }

        function laterdate(){
            var now=new Date()
            var laterdatee=new Date("Dec 31,2020")
            alert("later date: "+laterdatee)
        }

        function ramadan(){
            var now=new Date();
            var lastramadan=new Date("June 18,2025")
            var diff=now - lastramadan;
            var dDiff = Math.floor(diff / (1000*60*60*24));
            alert(dDiff + " days have passed since 1st Ramadan, 2025")
        }

        function secondsElapsed(){
            var now=new Date();
            var lastseconds=now.getMinutes("january 1,2025");
            var diff=now - lastseconds;
            var sdiff=Math.floor(diff / (1000));
            alert(sdiff + " seconds had passed since beginning of 2025")
        }

        function task11(){
            var now=new Date();
            var oneHourAgo = new Date(now);
            oneHourAgo.setHours(oneHourAgo.getHours() - 1);
            alert("current date "+ now + "1 hour ago" + oneHourAgo);
        }

        function task12(){
           var now=new Date();
              var pastyear=new Date(now);
           pastyear.setFullYear(pastyear.getFullYear()-100);
           alert("current year "+ now + "100 years back" + pastyear)
        }

        function calculateAge(){
            var now=new Date();
            var birthyear=2004;
            var age=now.getFullYear()-birthyear;
            alert("your age is "+ age + " and your birth year is " + birthyear)
        }