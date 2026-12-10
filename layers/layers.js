ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32736").setExtent([272702.629294, 9153444.351989, 1044485.145263, 9590091.133267]);
var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid ',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var lyr_demcompressed2_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'demcompressed2<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/demcompressed2_1.png",
            attributions: ' ',
            projection: 'EPSG:32736',
            alwaysInRange: true,
            imageExtent: [553856.597000, 9166806.129200, 761077.379900, 9579413.206300]
        })
    });
var lyr_demcompressed_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'demcompressed<br />\
    <img src="styles/legend/demcompressed_2_0.png" /> 820<br />\
    <img src="styles/legend/demcompressed_2_1.png" /> 1060<br />\
    <img src="styles/legend/demcompressed_2_2.png" /> 1300<br />\
    <img src="styles/legend/demcompressed_2_3.png" /> 1540<br />\
    <img src="styles/legend/demcompressed_2_4.png" /> 1780<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/demcompressed_2.png",
            attributions: ' ',
            projection: 'EPSG:32736',
            alwaysInRange: true,
            imageExtent: [553856.597000, 9166806.129200, 761077.379900, 9579413.206300]
        })
    });
var format_Singida__Boundary_3 = new ol.format.GeoJSON();
var features_Singida__Boundary_3 = format_Singida__Boundary_3.readFeatures(json_Singida__Boundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Singida__Boundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Singida__Boundary_3.addFeatures(features_Singida__Boundary_3);
var lyr_Singida__Boundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Singida__Boundary_3, 
                style: style_Singida__Boundary_3,
                popuplayertitle: 'Singida__Boundary',
                interactive: true,
                title: '<img src="styles/legend/Singida__Boundary_3.png" /> Singida__Boundary'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_demcompressed2_1.setVisible(true);lyr_demcompressed_2.setVisible(true);lyr_Singida__Boundary_3.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_demcompressed2_1,lyr_demcompressed_2,lyr_Singida__Boundary_3];
lyr_Singida__Boundary_3.set('fieldAliases', {'Region_Cod': 'Region_Cod', 'Region_Nam': 'Region_Nam', });
lyr_Singida__Boundary_3.set('fieldImages', {'Region_Cod': '', 'Region_Nam': '', });
lyr_Singida__Boundary_3.set('fieldLabels', {'Region_Cod': 'no label', 'Region_Nam': 'no label', });
lyr_Singida__Boundary_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});