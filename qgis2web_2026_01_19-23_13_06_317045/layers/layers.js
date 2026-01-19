var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleLabels_2 = new ol.layer.Tile({
            'title': 'Google Labels',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}'
            })
        });
var format_Nodata_3 = new ol.format.GeoJSON();
var features_Nodata_3 = format_Nodata_3.readFeatures(json_Nodata_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nodata_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nodata_3.addFeatures(features_Nodata_3);
cluster_Nodata_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Nodata_3
});
var lyr_Nodata_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Nodata_3, 
                style: style_Nodata_3,
                popuplayertitle: 'No data',
                interactive: true,
                title: '<img src="styles/legend/Nodata_3.png" /> No data'
            });
var format_Lightworking_4 = new ol.format.GeoJSON();
var features_Lightworking_4 = format_Lightworking_4.readFeatures(json_Lightworking_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lightworking_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lightworking_4.addFeatures(features_Lightworking_4);
cluster_Lightworking_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Lightworking_4
});
var lyr_Lightworking_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Lightworking_4, 
                style: style_Lightworking_4,
                popuplayertitle: 'Light working',
                interactive: true,
                title: '<img src="styles/legend/Lightworking_4.png" /> Light working'
            });
var format_Lightnoworking_5 = new ol.format.GeoJSON();
var features_Lightnoworking_5 = format_Lightnoworking_5.readFeatures(json_Lightnoworking_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lightnoworking_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lightnoworking_5.addFeatures(features_Lightnoworking_5);
cluster_Lightnoworking_5 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Lightnoworking_5
});
var lyr_Lightnoworking_5 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Lightnoworking_5, 
                style: style_Lightnoworking_5,
                popuplayertitle: 'Light no working',
                interactive: true,
                title: '<img src="styles/legend/Lightnoworking_5.png" /> Light no working'
            });

lyr_GoogleTerrain_0.setVisible(false);lyr_GoogleSatellite_1.setVisible(true);lyr_GoogleLabels_2.setVisible(true);lyr_Nodata_3.setVisible(true);lyr_Lightworking_4.setVisible(true);lyr_Lightnoworking_5.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_GoogleSatellite_1,lyr_GoogleLabels_2,lyr_Nodata_3,lyr_Lightworking_4,lyr_Lightnoworking_5];
lyr_Nodata_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'number': 'number', 'W/NW': 'W/NW', 'Lease pro': 'Lease pro', });
lyr_Lightworking_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'number': 'number', 'W/NW': 'W/NW', 'Lease pro': 'Lease pro', });
lyr_Lightnoworking_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'number': 'number', 'W/NW': 'W/NW', 'Lease pro': 'Lease pro', });
lyr_Nodata_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'number': 'TextEdit', 'W/NW': 'TextEdit', 'Lease pro': 'TextEdit', });
lyr_Lightworking_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'number': 'TextEdit', 'W/NW': 'TextEdit', 'Lease pro': 'TextEdit', });
lyr_Lightnoworking_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'number': 'TextEdit', 'W/NW': 'TextEdit', 'Lease pro': 'TextEdit', });
lyr_Nodata_3.set('fieldLabels', {'id': 'inline label - always visible', 'Name': 'inline label - always visible', 'number': 'inline label - always visible', 'W/NW': 'inline label - always visible', 'Lease pro': 'no label', });
lyr_Lightworking_4.set('fieldLabels', {'id': 'inline label - always visible', 'Name': 'inline label - always visible', 'number': 'inline label - always visible', 'W/NW': 'inline label - always visible', 'Lease pro': 'inline label - always visible', });
lyr_Lightnoworking_5.set('fieldLabels', {'id': 'inline label - always visible', 'Name': 'inline label - always visible', 'number': 'inline label - always visible', 'W/NW': 'inline label - always visible', 'Lease pro': 'inline label - always visible', });
lyr_Lightnoworking_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});