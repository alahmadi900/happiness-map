
// Set the dimensions of the canvas / graph
var	margin = {top: 30, right:200, bottom: 30, left: 150},
	width = 1200 ,
	height = 500 - margin.top - margin.bottom;
 

    var xScale = d3.scale.linear()
				//.domain([100,12000])
                .rangeRound([margin.left, width-margin.right]),
                
		yScale = d3.scale.linear()
				//.domain([0.5,200])
				.rangeRound([height-margin.top-margin.bottom, 20]),
		rScale = d3.scale.log()
			//	.domain([0,1500000])
				.rangeRound([1, 10]);

	var color = d3.scale.category10();
    
    var  color1 = d3.scale.linear()
            .range(["#2E8ECE", "#40D47E", "#E98B39", "#D14233"])
            .domain([20000, 400000, 1000000, 1600000]);
    
    
    
var svgBubble = d3.select("body")
    		.append("svg")
    		.attr("width", width)
    		.attr("height", height)
    		.attr("viewBox", function (d) {
    			return "0,0," +width + "," + height;
    		});         
    function getMinValue(country,selctedMetric,year){
        var min =0999999;
        var keys= d3.keys(happinessData[country])
        //keys.forEach(function(d) { 
            if(happinessData[country][year] && happinessData[country][year][selctedMetric]){
                if(Number(happinessData[country][year][selctedMetric])<min){
                    min = Number(happinessData[country][year][selctedMetric]);
                } 
            } 
        
  //  });
    return min;
        
    }
    function getMaxValue(country,selctedMetric,year){
        var max =0;
        var keys= d3.keys(happinessData[country])   
        //keys.forEach(function(d) { 
            if(happinessData[country][year] && happinessData[country][year][selctedMetric]){
         if(Number(happinessData[country][year][selctedMetric])>max){
            max = Number(happinessData[country][year][selctedMetric]);
         }
        }
    //});
    return max;
   
}
    function drawBubble(x,y,r,year){

        svgBubble.selectAll(".axis").remove()
        svgBubble.selectAll(".bubble").remove()

        var xMin=99999,yMin=99999,rMin=99999,xMax=0,yMax=0,rMax=0;

        var data=[];
        var countries= d3.keys(happinessData)   
      
        countries.forEach(function(country,i) {
            
            xMin = Math.min(getMinValue(country,x,year),xMin)
            yMin = Math.min(getMinValue(country,y,year),yMin)
            rMin = Math.min(getMinValue(country,r,year),rMin)
            xMax = Math.max(getMaxValue(country,x,year),xMax)
            yMax = Math.max(getMaxValue(country,y,year),yMax)
            rMax = Math.max(getMaxValue(country,r,year),rMax)
            if(happinessData[country][year] 
                && happinessData[country][year][x]
                && happinessData[country][year][y]
                && happinessData[country][year][r]){
            data.push({
                "country":country,
                "x":happinessData[country][year][x],
                "y":happinessData[country][year][y],
                "r":happinessData[country][year][r]
            })
            }
        });
        console.log(rMin,rMax);
    if(r=="Happiness"){
        rMin=0.0;
        rMax=10.0;
    }
    xScale.domain([xMin,xMax])
    yScale.domain([yMin,yMax])
    
    rScale.domain([rMin,rMax])

    var xAxis = d3.svg.axis()
    .scale(xScale)
    .orient("bottom")
    
var yAxis = d3.svg.axis()
    .scale(yScale)
    .orient("left")
    .ticks(7)
   
    svgBubble.append("g")       
        .attr("class", "axis")
        .attr("transform", "translate(0," + (height-margin.top-margin.bottom) + ")")
        .call(xAxis).append("text")
        .attr("class", "axis-title")
        .attr("x", width/2)
        .attr("dy", "2.71em")
        .style("text-anchor", "end")
        .attr("fill", "black")
        .text(x);
        
    
    svgBubble.append("g")       
        .attr("class", "axis")
        .attr("transform", function(){ 
            return "translate(" + margin.left + ", 0)";
        })
        .call(yAxis)
        .append("text")
    .attr("class", "axis-title")
    .attr("transform", "rotate(-90)")
    .attr("x", -200)
    .attr("y", -30)
   //.attr("dx", "3.71em")
    .style("text-anchor", "end")
    .attr("fill", "black")
    .text(y);

    
            var bubble = svgBubble.selectAll("circle")
			.data(data)
			.enter()
            .append("circle");
            
            bubble
            .attr("r", 0)
            .transition()
        .delay(function(d,i){
            return 20*i;
        })
            .attr("class","bubble")
			.style("stroke", function (d,i) {
					return color(i);
			})
			.style("fill", function (d,i) {
					return color(i);
			})
			.attr("cx", function (d) {
					return xScale(d.x);
			})
			.attr("cy", function (d) {
					return yScale(d.y);
			})
			.attr("r", function (d) {
					return rScale(d.r);
            });
            bubble.on('mouseover', function(d){
               
            
            tooltip.attr("class", "data-tooltip");
            tooltip.style("left", d3.event.pageX + 10 + "px");
            tooltip.style("top", d3.event.pageY - 25 + "px");
            tooltip.style("display", "inline-block");
                 
            tooltip.html("<div class='tooltip-title'>"+d.country+"</div><div class='tooltip-count'> "
            +x+" : "+Number(happinessData[d.country][year][x]).toFixed(2)+"</br>"+
            y+" : "+Number(happinessData[d.country][year][y]).toFixed(2)+"</br>"+
            r+" : "+Number(happinessData[d.country][year][r]).toFixed(2)+"</br>"
            
            +"<div>");   

        })
            .on("mouseout", function(d) {
                tooltip.style("display", "none");
            });
            
        }