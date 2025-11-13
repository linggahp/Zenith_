var wms_layers = [];

var lyr_01112025_FOTODRONETBPGPS_r2int3_0 = new ol.layer.Image({
        opacity: 1,
        
    title: '01112025_FOTO DRONE TBP-GPS_r2-int3<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/01112025_FOTODRONETBPGPS_r2int3_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [14181355.529497, -177829.355379, 14190877.170316, -166975.553326]
        })
    });
var format_BDY_STOCK_1 = new ol.format.GeoJSON();
var features_BDY_STOCK_1 = format_BDY_STOCK_1.readFeatures(json_BDY_STOCK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BDY_STOCK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BDY_STOCK_1.addFeatures(features_BDY_STOCK_1);
var lyr_BDY_STOCK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BDY_STOCK_1, 
                style: style_BDY_STOCK_1,
                popuplayertitle: 'BDY_STOCK',
                interactive: true,
    title: 'BDY_STOCK<br />\
    <img src="styles/legend/BDY_STOCK_1_0.png" /> MINE PILE<br />\
    <img src="styles/legend/BDY_STOCK_1_1.png" /> MINE YEAR<br />\
    <img src="styles/legend/BDY_STOCK_1_2.png" /> STOCK PILE<br />\
    <img src="styles/legend/BDY_STOCK_1_3.png" /> STOCK YEAR<br />\
    <img src="styles/legend/BDY_STOCK_1_4.png" /> <br />' });
var format_GRADEJALAN_2 = new ol.format.GeoJSON();
var features_GRADEJALAN_2 = format_GRADEJALAN_2.readFeatures(json_GRADEJALAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GRADEJALAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GRADEJALAN_2.addFeatures(features_GRADEJALAN_2);
var lyr_GRADEJALAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GRADEJALAN_2, 
                style: style_GRADEJALAN_2,
                popuplayertitle: 'GRADE JALAN',
                interactive: true,
    title: 'GRADE JALAN<br />\
    <img src="styles/legend/GRADEJALAN_2_0.png" /> 0 - 12<br />\
    <img src="styles/legend/GRADEJALAN_2_1.png" /> 12 - 15<br />\
    <img src="styles/legend/GRADEJALAN_2_2.png" /> 15 - 19.7<br />' });

lyr_01112025_FOTODRONETBPGPS_r2int3_0.setVisible(true);lyr_BDY_STOCK_1.setVisible(true);lyr_GRADEJALAN_2.setVisible(true);
var layersList = [lyr_01112025_FOTODRONETBPGPS_r2int3_0,lyr_BDY_STOCK_1,lyr_GRADEJALAN_2];
lyr_BDY_STOCK_1.set('fieldAliases', {'Id': 'Id', 'ID_STOCK': 'ID_STOCK', 'Keterangan': 'Keterangan', 'LUAS': 'LUAS', 'AKTIF_GPS': 'AKTIF_GPS', });
lyr_GRADEJALAN_2.set('fieldAliases', {'Layer': 'Layer', 'Linetype': 'Linetype', 'PANJANG': 'PANJANG', 'GRADE': 'GRADE', });
lyr_BDY_STOCK_1.set('fieldImages', {'Id': 'Range', 'ID_STOCK': 'TextEdit', 'Keterangan': 'TextEdit', 'LUAS': 'TextEdit', 'AKTIF_GPS': 'TextEdit', });
lyr_GRADEJALAN_2.set('fieldImages', {'Layer': 'TextEdit', 'Linetype': 'TextEdit', 'PANJANG': 'TextEdit', 'GRADE': 'TextEdit', });
lyr_BDY_STOCK_1.set('fieldLabels', {'Id': 'no label', 'ID_STOCK': 'inline label - always visible', 'Keterangan': 'inline label - always visible', 'LUAS': 'no label', 'AKTIF_GPS': 'no label', });
lyr_GRADEJALAN_2.set('fieldLabels', {'Layer': 'no label', 'Linetype': 'no label', 'PANJANG': 'inline label - always visible', 'GRADE': 'no label', });
lyr_GRADEJALAN_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});