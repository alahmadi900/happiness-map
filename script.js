
  $( function() {
    $( "#slider" ).slider();
  } );

var width = d3.select('#map').node().getBoundingClientRect().width,
height = d3.select('#map').node().getBoundingClientRect().height;

var center = [width / 2, height / 2];
var tooltip = d3.select("body").append("div"); 
var projection = d3.geo.mercator().scale(width / 2.2 / Math.PI)
.rotate([-11, 0])
.translate([(width) / 2, height * 1.4 / 2])
.precision(.1);
var happinessData={};

var color;
var svg = d3.select("#map")
.append("svg")
.attr("width", width)
.attr("height", height)

var path = d3.geo.path()
.projection(projection);

var g = svg.append("g");
        loadData();
function loadSelect2() {

    var options = [];
   
    Object.keys(happinessData).forEach(function(d){
        
        options.push({id: d, text: d})
        
    })   
   
    $('.js-example-basic-multiple').select2({
        width:'500px',
        maximumSelectionLength:5,
        data: options
    });
    $('.js-example-basic-multiple2').select2({
        width:'500px',
        maximumSelectionLength:1,
        data: options
    });
   
    
    $('.js-example-basic-multiple').on('change', function(e) {

       
        drawLine($(".js-example-basic-multiple").select2("val"),$("#metric").val())
   });
   $('.js-example-basic-multiple2').on('change', function(e) {
   
    compare($(".js-example-basic-multiple2").select2("val"),$("#metric").val())
});

var selectedCountries=["United States","India","Canada","South Africa","Pakistan"]; 
$('.js-example-basic-multiple').val(selectedCountries).trigger("change");
$('.js-example-basic-multiple2').val(["United States"]).trigger("change");
$("#metric").on('change', function(e) {
   
    compare($(".js-example-basic-multiple2").select2("val"),$("#metric").val())
});


$("#metricX").on('change', function(e) {
    drawBubble($("#metricX").val(),$("#metricY").val(),$("#metricR").val(),$("#graph3Year").val())
});
$("#metricY").on('change', function(e) {
    drawBubble($("#metricX").val(),$("#metricY").val(),$("#metricR").val(),$("#graph3Year").val())
});
$("#metricR").on('change', function(e) {
    drawBubble($("#metricX").val(),$("#metricY").val(),$("#metricR").val(),$("#graph3Year").val())
});
$("#graph3Year").on('change', function(e) {
    drawBubble($("#metricX").val(),$("#metricY").val(),$("#metricR").val(),$("#graph3Year").val())
}); 
}  

 function changeRadioValue(){
    drawMap(Number($( "#custom-handle" ).text()),$("input[name='type']:checked").val());
 }

    function drawMap(year,type){

        
    g.selectAll("path").remove();
    g.selectAll("rect").remove();
    g.selectAll("text").remove();
    

    var color1Range = ["#9e0142","#d53e4f","#f46d43","#fdae61","#fee08b","#e6f598","#abdda4","#66c2a5","#3288bd","#5e4fa2"];
    color=  d3.scale.ordinal() // D3 Version 4
    .domain([1,2,3,4,5,6,7,8,9,10])
    .range(color1Range);
    
    var color2Range = ["#e74c3c", "#95a5a6", "#2ecc71","rgb(238, 238, 238)"];
    var color2 = d3.scale.ordinal()
    .range(color2Range)
    .domain([-1, 0, 1,-2]);
    

    
    g.selectAll("path")
    .data(topojson.feature(world,world.objects.countries).features)
        .enter()
        .append("path")
        .attr("d", path)
        .style("stroke","black")
        .style("stroke-width","1")
        .attr("class", function(d) { 
            return "country "+d.properties.name.split(" ").join("-");
        })
        .on("click", clicked)
        .on('mouseover', function(d){
            var tootlipType= "Happiness Index"
            if(type!='happiness'){
                tootlipType = "Change from Last Year"
            }
       
            showCountyTooltip(d,happinessData[d.properties.name][year][type],tootlipType);
        })
        .style("fill",function(d){
            
            if(type=="happiness"){
            if(happinessData[d.properties.name] && happinessData[d.properties.name][year] && happinessData[d.properties.name][year][type]){
                return color(Math.floor(happinessData[d.properties.name][year][type]));
            }
            return "#eee"
            } else {
               
                if(happinessData[d.properties.name] && happinessData[d.properties.name][year] && happinessData[d.properties.name][year][type] && happinessData[d.properties.name][year][type]!='NA'){
                    
                    return color2(Math.floor(happinessData[d.properties.name][year][type]));
                }
                return "#eee"
            }
            
        })
        .on("mouseout", function(d) {
            tooltip.style("display", "none");
        }).style('stroke-width', 0.5)
        .style("opacity",0.8);


        if(type=="happiness") {
        for (var i = 0; i < color1Range.length; i++) {
            
            g.append("rect") 
            .attr("x", function(d){ return (i+1) *20 }) // X position is width of line graph + some epadding.
            .attr("y", height+50) // Y position is based on index of rect.
            .attr("width", 20) //Fixed width and height
            .attr("height", 20)
            .style("opacity","0.8")
            //.style("cursor","pointer")
            .style("fill", function(d) { 
              return color1Range[i]
            })
            g.append("text") 
            .attr("x", function(d){ return ((i+1) *20)+5 }) // X position is width of line graph + some epadding.
            .attr("y", height+65) // Y position is based on index of rect.
            .attr("width", 20) //Fixed width and height
            .attr("height", 20)
            .style("fill","black")
            //.style("cursor","pointer")
            .text(i)

          }
          g.append("text") 
            .attr("x", function(d){ return 20}) // X position is width of line graph + some epadding.
            .attr("y", height+45) // Y position is based on index of rect.
            .attr("width", 20) //Fixed width and height
            .attr("height", 20)
            //.style("cursor","pointer")
            .text("Happiness Index")
        } else {
            for (var i = 0; i < color2Range.length; i++) {
            
                g.append("rect") 
                .attr("x", function(d){ return ((i) *75 )+2}) // X position is width of line graph + some epadding.
                .attr("y", height+50) // Y position is based on index of rect.
                .attr("width", 75 ) //Fixed width and height
                .attr("height", 20)
                .style("opacity","0.8")
                //.style("cursor","pointer")
                .style("fill", function(d) { 
                  return color2Range[i]
                })
                g.append("text") 
                .attr("x", function(d){ return ((i) *75 )+3 }) // X position is width of line graph + some epadding.
                .attr("y", height+65) // Y position is based on index of rect.
                
                .style("fill","black")
                //.style("cursor","pointer")
                .text(function(){
                    if(i==0) return "Negative" ;
                    else if (i==1) return "No Change";
                    else if (i==2) return "Positive"
                    else return "NA";
                })
    
              }
              g.append("text") 
                .attr("x", function(d){ return 60}) // X position is width of line graph + some epadding.
                .attr("y", height+45) // Y position is based on index of rect.
                .attr("width", 20) //Fixed width and height
                .attr("height", 20)
                //.style("cursor","pointer")
                .text("Happiness Change") 
        }

    }


var zoom = d3.behavior.zoom()
.scaleExtent([1, 10])
.on("zoom", function () {
   
    g.attr("transform", "translate(" + d3.event.translate.join(",") + ") scale(" + d3.event.scale + ")");
    g.selectAll("path")
            .attr("d", path.projection(projection))
            //.style('stroke-width', 0.2/zoom.scale());
      
    d3.select("#map-zoomer").node().value = zoom.scale();
        
});

svg.call(zoom);

d3.select('#zoom-in').on('click', function () {

var scale = zoom.scale(), extent = zoom.scaleExtent(), translate = zoom.translate();
var x = translate[0], y = translate[1];
var factor = 1.2;

var target_scale = scale * factor;

if (scale === extent[1]) {
return false;
}
var clamped_target_scale = Math.max(extent[0], Math.min(extent[1], target_scale));
if (clamped_target_scale != target_scale) {
target_scale = clamped_target_scale;
factor = target_scale / scale;
}
x = (x - center[0]) * factor + center[0];
y = (y - center[1]) * factor + center[1];

zoom.scale(target_scale).translate([x, y]);

g.transition().attr("transform", "translate(" + zoom.translate().join(",") + ") scale(" + zoom.scale() + ")");
g.selectAll("path")
    .attr("d", path.projection(projection));


d3.select("#map-zoomer").node().value = zoom.scale();
});

d3.select('#zoom-out').on('click', function () {
var scale = zoom.scale(), extent = zoom.scaleExtent(), translate = zoom.translate();
var x = translate[0], y = translate[1];
var factor = 1 / 1.2;

var target_scale = scale * factor;

if (scale === extent[0]) {
return false;
}
var clamped_target_scale = Math.max(extent[0], Math.min(extent[1], target_scale));
if (clamped_target_scale != target_scale) {
target_scale = clamped_target_scale;
factor = target_scale / scale;
}
x = (x - center[0]) * factor + center[0];
y = (y - center[1]) * factor + center[1];

zoom.scale(target_scale).translate([x, y]);

g.transition()
    .attr("transform", "translate(" + zoom.translate().join(",") + ") scale(" + zoom.scale() + ")");
g.selectAll("path")
    .attr("d", path.projection(projection));


d3.select("#map-zoomer").node().value = zoom.scale();
});

d3.select('#reset').on('click', function () {
reset()
});
function reset(){
    zoom.translate([0, 0]);
zoom.scale(1);
g.transition().attr("transform", "translate(" + zoom.translate().join(",") + ") scale(" + zoom.scale() + ")");
g.selectAll("path")
    .attr("d", path.projection(projection))

d3.select("#map-zoomer").node().value = zoom.scale();
}

d3.select('#map-zoomer').on("change", function () {

var scale = zoom.scale(), extent = zoom.scaleExtent(), translate = zoom.translate();
var x = translate[0], y = translate[1];
var target_scale = +this.value;
var factor = target_scale / scale;

var clamped_target_scale = Math.max(extent[0], Math.min(extent[1], target_scale));
if (clamped_target_scale != target_scale) {
target_scale = clamped_target_scale;
factor = target_scale / scale;
}
x = (x - center[0]) * factor + center[0];
y = (y - center[1]) * factor + center[1];

zoom.scale(target_scale).translate([x, y]);

g.transition()
    .attr("transform", "translate(" + zoom.translate().join(",") + ") scale(" + zoom.scale() + ")");
g.selectAll("path")
    .attr("d", path.projection(projection));    
});



  function showCountyTooltip(d,value,type){
    label = d.properties.name;
    tooltip.attr("class", "data-tooltip");
    tooltip.style("left", d3.event.pageX + 10 + "px");
    tooltip.style("top", d3.event.pageY - 25 + "px");
    tooltip.style("display", "inline-block");
    
    if(type=="Happiness Index")  
    tooltip.html("<div class='tooltip-title'>"+label+"</div><div class='tooltip-count'>"+type +" : "+Number(value).toFixed(2)+"<div>");   
    else  
    tooltip.html("<div class='tooltip-title'>"+label+"</div><div class='tooltip-count'>"+type +" : "+value+"<div>");  

    }
  
  function clicked(d) {
    if (d3.event.defaultPrevented) return;
    if (active.node() === this) {
        active.classed("active", false);
        active = d3.select(null);
        zoom.translate([0, 0]);
        zoom.scale(1);
        return reset()
    };
    active.classed("active", false);
    active = d3.select(this).classed("active", true);
  
    var bounds = path.bounds(d),
        dx = bounds[1][0] - bounds[0][0],
        dy = bounds[1][1] - bounds[0][1],
        x = (bounds[0][0] + bounds[1][0]) / 2,
        y = (bounds[0][1] + bounds[1][1]) / 2,
        scale = Math.max(1, Math.min(8, 0.9 / Math.max(dx / width, dy / height))),
        translate = [width / 2 - scale * x, height / 2 - scale * y];
        
    
        svg.call(zoom.translate(translate).scale(scale).event); // not in d3 v4
       
  }
  function animatelines(whichline,type) {

    // Look at what button was clicked
   
      
    // First set all the lines to be invisible
    //d3.selectAll(".line").style("opacity","0");
      
    // Then highlight the main line to be fully visable and give it a thicker stroke
    d3.select(".line-"+type+"-"+whichline).style("opacity","1").style("stroke-width",4);
  
    // First work our the total length of the line 
    var totalLength = d3.select(".line-"+type+"-"+whichline).node().getTotalLength();
    
    d3.selectAll(".line-"+type+"-"+whichline)
      // Set the line pattern to be an long line followed by an equally long gap
      .attr("stroke-dasharray", totalLength + " " + totalLength)
      // Set the intial starting position so that only the gap is shown by offesetting by the total length of the line
      .attr("stroke-dashoffset", totalLength)
      // Then the following lines transition the line so that the gap is hidden...
      .transition()
      .duration(1000)
      .ease("quad") //Try linear, quad, bounce... see other examples here - http://bl.ocks.org/hunzy/9929724
      .attr("stroke-dashoffset", 0);
          
  
}
function scrollElement(element){
    console.log(element)
$([document.documentElement, document.body]).animate({
    scrollTop: $("#"+element).offset().top-100
}, 2000);
}