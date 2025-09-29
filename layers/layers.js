var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 0.903000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PelangganCabangCiamis10092025_1 = new ol.format.GeoJSON();
var features_PelangganCabangCiamis10092025_1 = format_PelangganCabangCiamis10092025_1.readFeatures(json_PelangganCabangCiamis10092025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PelangganCabangCiamis10092025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PelangganCabangCiamis10092025_1.addFeatures(features_PelangganCabangCiamis10092025_1);
var lyr_PelangganCabangCiamis10092025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PelangganCabangCiamis10092025_1, 
                style: style_PelangganCabangCiamis10092025_1,
                popuplayertitle: 'Pelanggan Cabang Ciamis 10092025',
                interactive: true,
                title: '<img src="styles/legend/PelangganCabangCiamis10092025_1.png" /> Pelanggan Cabang Ciamis 10092025'
            });
var format_JaringanPipaCiamis06_2 = new ol.format.GeoJSON();
var features_JaringanPipaCiamis06_2 = format_JaringanPipaCiamis06_2.readFeatures(json_JaringanPipaCiamis06_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanPipaCiamis06_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanPipaCiamis06_2.addFeatures(features_JaringanPipaCiamis06_2);
var lyr_JaringanPipaCiamis06_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanPipaCiamis06_2, 
                style: style_JaringanPipaCiamis06_2,
                popuplayertitle: 'Jaringan Pipa Ciamis 06',
                interactive: true,
    title: 'Jaringan Pipa Ciamis 06<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_0.png" /> 16,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_1.png" /> 20,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_2.png" /> 25,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_3.png" /> 40,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_4.png" /> 50,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_5.png" /> 75,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_6.png" /> 100,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_7.png" /> 150,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_8.png" /> 200,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_9.png" /> 250,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_10.png" /> 300,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_11.png" /> 400,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_12.png" /> 500,000000000000000<br />\
    <img src="styles/legend/JaringanPipaCiamis06_2_13.png" /> <br />' });
var group_accesories = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'accesories'});
var group_bataswilayahpelayanan = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'batas wilayah pelayanan'});
var group_IKKJATINAGARA = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'IKK JATINAGARA'});
var group_DMA = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'DMA'});
var group_jaringanpipa = new ol.layer.Group({
                                layers: [lyr_JaringanPipaCiamis06_2,],
                                fold: 'open',
                                title: 'jaringan pipa '});
var group_Pelanggan = new ol.layer.Group({
                                layers: [lyr_PelangganCabangCiamis10092025_1,],
                                fold: 'open',
                                title: 'Pelanggan'});
var group_PETADASAR = new ol.layer.Group({
                                layers: [lyr_GoogleSatelliteHybrid_0,],
                                fold: 'open',
                                title: 'PETA DASAR'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_PelangganCabangCiamis10092025_1.setVisible(true);lyr_JaringanPipaCiamis06_2.setVisible(true);
var layersList = [group_PETADASAR,group_Pelanggan,group_jaringanpipa];
lyr_PelangganCabangCiamis10092025_1.set('fieldAliases', {'gid': 'gid', 'nosamw': 'nosamw', 'nama desa': 'nama desa', 'nama kec': 'nama kec', 'dma': 'dma', 'elevasidem': 'elevasidem', 'photo_rmh': 'photo_rmh', 'Photo_wm': 'Photo_wm', 'nama': 'nama', 'alamat': 'alamat', 'gol': 'gol', 'golpel': 'golpel', 'statuspel': 'statuspel', 'statpel': 'statpel', 'merk_met': 'merk_met', 'no_met': 'no_met', 'tag': 'tag', 'tagrp': 'tagrp', 'drd': 'drd', 'tgk': 'tgk', 'pakai': 'pakai', });
lyr_JaringanPipaCiamis06_2.set('fieldAliases', {'gid': 'gid', 'jenis_pipa': 'jenis_pipa', 'dia_pipa': 'dia_pipa', 'pj_pipa': 'pj_pipa', 'jml_bocor': 'jml_bocor', 'stus_pipa': 'stus_pipa', 'thn_pasang': 'thn_pasang', });
lyr_PelangganCabangCiamis10092025_1.set('fieldImages', {'gid': '', 'nosamw': '', 'nama desa': '', 'nama kec': '', 'dma': '', 'elevasidem': '', 'photo_rmh': '', 'Photo_wm': '', 'nama': '', 'alamat': '', 'gol': '', 'golpel': '', 'statuspel': '', 'statpel': '', 'merk_met': '', 'no_met': '', 'tag': '', 'tagrp': '', 'drd': '', 'tgk': '', 'pakai': '', });
lyr_JaringanPipaCiamis06_2.set('fieldImages', {'gid': 'TextEdit', 'jenis_pipa': 'ValueMap', 'dia_pipa': 'ValueMap', 'pj_pipa': 'TextEdit', 'jml_bocor': 'TextEdit', 'stus_pipa': 'TextEdit', 'thn_pasang': 'DateTime', });
lyr_PelangganCabangCiamis10092025_1.set('fieldLabels', {'gid': 'no label', 'nosamw': 'no label', 'nama desa': 'inline label - visible with data', 'nama kec': 'inline label - visible with data', 'dma': 'no label', 'elevasidem': 'no label', 'photo_rmh': 'no label', 'Photo_wm': 'no label', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', 'gol': 'no label', 'golpel': 'no label', 'statuspel': 'no label', 'statpel': 'no label', 'merk_met': 'no label', 'no_met': 'no label', 'tag': 'no label', 'tagrp': 'no label', 'drd': 'no label', 'tgk': 'no label', 'pakai': 'no label', });
lyr_JaringanPipaCiamis06_2.set('fieldLabels', {'gid': 'no label', 'jenis_pipa': 'inline label - visible with data', 'dia_pipa': 'inline label - visible with data', 'pj_pipa': 'no label', 'jml_bocor': 'no label', 'stus_pipa': 'no label', 'thn_pasang': 'no label', });
lyr_JaringanPipaCiamis06_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});