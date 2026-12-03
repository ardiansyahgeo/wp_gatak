var size = 0;
var placement = 'point';
function categories_JARINGANENERGI_13(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                switch(value.toString()) {case 'Saluran Udara Tegangan Menengah (SUTM)':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(76,230,42,1.0)', lineDash: [13.072,6.536,3.268,6.536], lineCap: 'square', lineJoin: 'bevel', width: 3.268}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Saluran Udara Tegangan Rendah (SUTR)':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(236,235,96,1.0)', lineDash: [13.072,6.536,3.268,6.536], lineCap: 'square', lineJoin: 'bevel', width: 3.268}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Saluran Udara Tegangan Tinggi (SUTT)':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(217,166,52,1.0)', lineDash: [13.072,6.536,3.268,6.536], lineCap: 'square', lineJoin: 'bevel', width: 3.268}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_JARINGANENERGI_13 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    var value = feature.get("NAMOBJ");
    var labelText = "";
    size = 0;
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 8;
    var offsetY = 3;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
var style = categories_JARINGANENERGI_13(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement);

    return style;
};
