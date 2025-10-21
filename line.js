

// Set the dimensions of the canvas / graph
var	margin = {top: 30, right:200, bottom: 70, left: 150},
	width = 1200 ,
	height = 500 - margin.top - margin.bottom;
 

// Set the ranges
var	x = d3.scale.linear().range([0, width- margin.left - margin.right]);
var	y = d3.scale.linear().range([height, 0]);
 
// Define the axes
var	xAxis = d3.svg.axis().scale(x)
	.orient("bottom").ticks(5);
 
var	yAxis = d3.svg.axis().scale(y)
    .orient("left").ticks(5);
    
 
    x.domain([2004,2017]);
    y.domain([0, 10]);

// Adds the svgLine canvas
var	svgLine = d3.select("#line")
	.append("svg")
		.attr("width", width + margin.left + margin.right)
		.attr("height", height + margin.top + margin.bottom)
	.append("g")
		.attr("transform", "translate(" + margin.left + "," + margin.top + ")");
 
        	//    
    // Add the X Axis
svgLine.append("g")		
    .attr("class", "x axis")
    .attr("transform", "translate(0," + height + ")")
    .call(xAxis)
    .append("text")
        .attr("class", "axis-title")
        .attr("x", width/2.7)
        .attr("dy", "2.71em")
        .style("text-anchor", "end")
        .attr("fill", "black")
        .text("Year");

// Add the Y Axis
svgLine.append("g")		
    .attr("class", "y axis")
    .call(yAxis)
    .append("text")
    .attr("class", "y-axis-title-2")
    .attr("transform", "rotate(-90)")
    .attr("x", -150)
    .attr("y", -30)
   //.attr("dx", "3.71em")
    .style("text-anchor", "end")
    .attr("fill", "black")
        .text("World Happiness Index");;


// Define the line
var	valueline = d3.svg.line()
.interpolate("monotone")   
	.x(function(d) { 
        return x(d.date); 
    })
	.y(function(d) { return y(d.value); });

	// Get the data

var c20 = d3.scale.category20();

function drawLine(countries,selctedMetric){

    svgLine.selectAll(".line").remove()
    svgLine.selectAll(".legend").remove()
    svgLine.selectAll(".circle").remove()

    
var data = [];
countries.forEach(function(country,i) {
   
    var keys= d3.keys(happinessData[country]),data = [];
    keys.forEach(function(d) {  
       
        if(happinessData[country][d]["happiness"])
        data.push({"date":d,"value":happinessData[country][d]["happiness"]})
        });
     

	// Add the valueline path.
	var path =svgLine.append("path")	
		.attr("class", "line line-2-"+i)
        .attr("d", valueline(data))
        .style("stroke",function(d){
            return c20(i)
        });
  
       
        animatelines(i,2)

    var selectCircle = svgLine.selectAll(".c-"+country)
        .data(data)
        .enter().append("circle")


        selectCircle
        .style("fill",function(d){
            return c20(i)
        })
        .attr("r", 0)
        .transition()
        .delay(function(d,i){
            return 100*i
        })
    .attr("class", "circle c-"+country)
    .attr("r", 3.5)
    .attr("cx", function(d) {
      return x(d.date)
    })
    .attr("cy", function(d) {
      return y(d.value)
    })
    .style("fill",function(d){
        return c20(i)
    })
    
    selectCircle.on('mouseover', function(d){
        tooltip.attr("class", "data-tooltip");
    tooltip.style("left", d3.event.pageX + 10 + "px");
    tooltip.style("top", d3.event.pageY - 25 + "px");
    tooltip.style("display", "inline-block");
         
    tooltip.html("<div class='tooltip-title'>"+country+"</div><div class='tooltip-count'> Happiness Index :"+Number(d.value).toFixed(2)+"<div>");   
    })
    .on("mouseout", function(d) {
        tooltip.style("display", "none");
    });
	
        

 });

 
 //Legends 
        //Create lagende svgLine object with defined width and height
        var legend = svgLine.append("g")
            .attr("class", "legend")
            .attr("height", 100)
            .attr("width", 100)
          .attr('transform', 'translate('+margin.right*-1+',50)')    
            
          
          legend.selectAll('rect')
            .data(countries) // Traverse thorugh data
            .enter()
            .append("rect") 
            .attr("x", width + 65) // X position is width of line graph + some epadding.
            .attr("y", function(d, i){ return i *  30;}) // Y position is based on index of rect.
            .attr("width", 25) //Fixed width and height
            .attr("height", 20)
            //.style("cursor","pointer")
            .style("fill", function(d,i) { 
             
              return c20(i);
            })
            
          legend.selectAll('text')
            .data(countries)
            .enter()
            .append("text")
            .style("font-size","12px")
            //.style("cursor","pointer")
            .attr("x", width + 100)
            .attr("y", function(d, i){ return i *  30 +12;})
            .text(function(d) {
            
              return d;
            });    
}