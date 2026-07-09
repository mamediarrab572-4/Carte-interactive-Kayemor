var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ROUTE_1 = new ol.format.GeoJSON();
var features_ROUTE_1 = format_ROUTE_1.readFeatures(json_ROUTE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROUTE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROUTE_1.addFeatures(features_ROUTE_1);
var lyr_ROUTE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROUTE_1, 
                style: style_ROUTE_1,
                popuplayertitle: 'ROUTE',
                interactive: true,
                title: '<img src="styles/legend/ROUTE_1.png" /> ROUTE'
            });
var format_CHEFLIEU_2 = new ol.format.GeoJSON();
var features_CHEFLIEU_2 = format_CHEFLIEU_2.readFeatures(json_CHEFLIEU_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CHEFLIEU_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CHEFLIEU_2.addFeatures(features_CHEFLIEU_2);
cluster_CHEFLIEU_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_CHEFLIEU_2
});
var lyr_CHEFLIEU_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_CHEFLIEU_2, 
                style: style_CHEFLIEU_2,
                popuplayertitle: 'CHEF LIEU',
                interactive: true,
                title: '<img src="styles/legend/CHEFLIEU_2.png" /> CHEF LIEU'
            });
var format_CoursdeauBaobolong_3 = new ol.format.GeoJSON();
var features_CoursdeauBaobolong_3 = format_CoursdeauBaobolong_3.readFeatures(json_CoursdeauBaobolong_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoursdeauBaobolong_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoursdeauBaobolong_3.addFeatures(features_CoursdeauBaobolong_3);
var lyr_CoursdeauBaobolong_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoursdeauBaobolong_3, 
                style: style_CoursdeauBaobolong_3,
                popuplayertitle: 'Cours d\'eau (Baobolong)',
                interactive: true,
                title: '<img src="styles/legend/CoursdeauBaobolong_3.png" /> Cours d\'eau (Baobolong)'
            });
var format_Quartiers_kaymor_4 = new ol.format.GeoJSON();
var features_Quartiers_kaymor_4 = format_Quartiers_kaymor_4.readFeatures(json_Quartiers_kaymor_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Quartiers_kaymor_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Quartiers_kaymor_4.addFeatures(features_Quartiers_kaymor_4);
var lyr_Quartiers_kaymor_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Quartiers_kaymor_4, 
                style: style_Quartiers_kaymor_4,
                popuplayertitle: 'Quartiers_kaymor',
                interactive: true,
    title: 'Quartiers_kaymor<br />\
    <img src="styles/legend/Quartiers_kaymor_4_0.png" /> <br />\
    <img src="styles/legend/Quartiers_kaymor_4_1.png" /> COULOUMBOUDOU<br />\
    <img src="styles/legend/Quartiers_kaymor_4_2.png" /> KAYEMOR<br />\
    <img src="styles/legend/Quartiers_kaymor_4_3.png" /> KEUR BAKARY<br />\
    <img src="styles/legend/Quartiers_kaymor_4_4.png" /> SANTHIE KOHEL<br />\
    <img src="styles/legend/Quartiers_kaymor_4_5.png" /> SONKORONG-H1 NDIAYENE<br />\
    <img src="styles/legend/Quartiers_kaymor_4_6.png" /> THISSE KAYEMOR - H1 TOUCOULEURGA<br />' });
var format_VILLAGES_5 = new ol.format.GeoJSON();
var features_VILLAGES_5 = format_VILLAGES_5.readFeatures(json_VILLAGES_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VILLAGES_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VILLAGES_5.addFeatures(features_VILLAGES_5);
cluster_VILLAGES_5 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_VILLAGES_5
});
var lyr_VILLAGES_5 = new ol.layer.Vector({
                declutter: false,
                source:cluster_VILLAGES_5, 
                style: style_VILLAGES_5,
                popuplayertitle: 'VILLAGES',
                interactive: true,
                title: '<img src="styles/legend/VILLAGES_5.png" /> VILLAGES'
            });
var format_commune_limitrophes_6 = new ol.format.GeoJSON();
var features_commune_limitrophes_6 = format_commune_limitrophes_6.readFeatures(json_commune_limitrophes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_commune_limitrophes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_commune_limitrophes_6.addFeatures(features_commune_limitrophes_6);
var lyr_commune_limitrophes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_commune_limitrophes_6, 
                style: style_commune_limitrophes_6,
                popuplayertitle: 'commune_limitrophes',
                interactive: true,
                title: '<img src="styles/legend/commune_limitrophes_6.png" /> commune_limitrophes'
            });
var format_COMMUNE_KAYEMOR_7 = new ol.format.GeoJSON();
var features_COMMUNE_KAYEMOR_7 = format_COMMUNE_KAYEMOR_7.readFeatures(json_COMMUNE_KAYEMOR_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMMUNE_KAYEMOR_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMMUNE_KAYEMOR_7.addFeatures(features_COMMUNE_KAYEMOR_7);
var lyr_COMMUNE_KAYEMOR_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMMUNE_KAYEMOR_7, 
                style: style_COMMUNE_KAYEMOR_7,
                popuplayertitle: 'COMMUNE_KAYEMOR',
                interactive: true,
                title: '<img src="styles/legend/COMMUNE_KAYEMOR_7.png" /> COMMUNE_KAYEMOR'
            });
var format_ROUTEDEPARTEMENTALE_8 = new ol.format.GeoJSON();
var features_ROUTEDEPARTEMENTALE_8 = format_ROUTEDEPARTEMENTALE_8.readFeatures(json_ROUTEDEPARTEMENTALE_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROUTEDEPARTEMENTALE_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROUTEDEPARTEMENTALE_8.addFeatures(features_ROUTEDEPARTEMENTALE_8);
var lyr_ROUTEDEPARTEMENTALE_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROUTEDEPARTEMENTALE_8, 
                style: style_ROUTEDEPARTEMENTALE_8,
                popuplayertitle: 'ROUTE DEPARTEMENTALE',
                interactive: true,
                title: '<img src="styles/legend/ROUTEDEPARTEMENTALE_8.png" /> ROUTE DEPARTEMENTALE'
            });
var format_ROUTESREGIONALES_9 = new ol.format.GeoJSON();
var features_ROUTESREGIONALES_9 = format_ROUTESREGIONALES_9.readFeatures(json_ROUTESREGIONALES_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROUTESREGIONALES_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROUTESREGIONALES_9.addFeatures(features_ROUTESREGIONALES_9);
var lyr_ROUTESREGIONALES_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROUTESREGIONALES_9, 
                style: style_ROUTESREGIONALES_9,
                popuplayertitle: 'ROUTES REGIONALES',
                interactive: true,
                title: '<img src="styles/legend/ROUTESREGIONALES_9.png" /> ROUTES REGIONALES'
            });
var format_Solssals2025_10 = new ol.format.GeoJSON();
var features_Solssals2025_10 = format_Solssals2025_10.readFeatures(json_Solssals2025_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Solssals2025_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Solssals2025_10.addFeatures(features_Solssals2025_10);
var lyr_Solssals2025_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Solssals2025_10, 
                style: style_Solssals2025_10,
                popuplayertitle: 'Sols salés 2025',
                interactive: true,
                title: '<img src="styles/legend/Solssals2025_10.png" /> Sols salés 2025'
            });
var format_solssals2015_11 = new ol.format.GeoJSON();
var features_solssals2015_11 = format_solssals2015_11.readFeatures(json_solssals2015_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_solssals2015_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_solssals2015_11.addFeatures(features_solssals2015_11);
var lyr_solssals2015_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_solssals2015_11, 
                style: style_solssals2015_11,
                popuplayertitle: 'sols  salés 2015',
                interactive: true,
                title: '<img src="styles/legend/solssals2015_11.png" /> sols  salés 2015'
            });
var format_Solssals2006_12 = new ol.format.GeoJSON();
var features_Solssals2006_12 = format_Solssals2006_12.readFeatures(json_Solssals2006_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Solssals2006_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Solssals2006_12.addFeatures(features_Solssals2006_12);
var lyr_Solssals2006_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Solssals2006_12, 
                style: style_Solssals2006_12,
                popuplayertitle: 'Sols salés 2006',
                interactive: true,
                title: '<img src="styles/legend/Solssals2006_12.png" /> Sols salés 2006'
            });
var format_Solssals1995_13 = new ol.format.GeoJSON();
var features_Solssals1995_13 = format_Solssals1995_13.readFeatures(json_Solssals1995_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Solssals1995_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Solssals1995_13.addFeatures(features_Solssals1995_13);
var lyr_Solssals1995_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Solssals1995_13, 
                style: style_Solssals1995_13,
                popuplayertitle: 'Sols salés 1995',
                interactive: true,
                title: '<img src="styles/legend/Solssals1995_13.png" /> Sols salés 1995'
            });
var group_Solssals = new ol.layer.Group({
                                layers: [lyr_Solssals2025_10,lyr_solssals2015_11,lyr_Solssals2006_12,lyr_Solssals1995_13,],
                                fold: 'close',
                                title: 'Sols salés'});
var group_Donnesderfrence = new ol.layer.Group({
                                layers: [lyr_ROUTE_1,lyr_CHEFLIEU_2,lyr_CoursdeauBaobolong_3,lyr_Quartiers_kaymor_4,lyr_VILLAGES_5,lyr_commune_limitrophes_6,lyr_COMMUNE_KAYEMOR_7,lyr_ROUTEDEPARTEMENTALE_8,lyr_ROUTESREGIONALES_9,],
                                fold: 'close',
                                title: 'Données de référence'});

lyr_OSMStandard_0.setVisible(true);lyr_ROUTE_1.setVisible(true);lyr_CHEFLIEU_2.setVisible(true);lyr_CoursdeauBaobolong_3.setVisible(true);lyr_Quartiers_kaymor_4.setVisible(true);lyr_VILLAGES_5.setVisible(true);lyr_commune_limitrophes_6.setVisible(true);lyr_COMMUNE_KAYEMOR_7.setVisible(true);lyr_ROUTEDEPARTEMENTALE_8.setVisible(true);lyr_ROUTESREGIONALES_9.setVisible(true);lyr_Solssals2025_10.setVisible(true);lyr_solssals2015_11.setVisible(true);lyr_Solssals2006_12.setVisible(true);lyr_Solssals1995_13.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_Donnesderfrence,group_Solssals];
lyr_ROUTE_1.set('fieldAliases', {'ID': 'ID', 'NEW_CODE': 'NEW_CODE', 'DENOMINATI': 'DENOMINATI', 'CLASSIFICA': 'CLASSIFICA', });
lyr_CHEFLIEU_2.set('fieldAliases', {'IDENTIFI': 'IDENTIFI', 'TYPE': 'TYPE', 'SOUSTYP': 'SOUSTYP', 'X': 'X', 'Y': 'Y', 'NOM': 'NOM', 'COMMENTA': 'COMMENTA', 'REGION': 'REGION', 'DEPARTEM': 'DEPARTEM', 'ARRONDIS': 'ARRONDIS', 'RANGADM': 'RANGADM', 'COLLECTI': 'COLLECTI', 'TOPONYME': 'TOPONYME', 'ID': 'ID', 'SRCETOPO': 'SRCETOPO', 'NOMCOMM': 'NOMCOMM', });
lyr_CoursdeauBaobolong_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'HYDROP_': 'HYDROP_', 'HYDROP_ID': 'HYDROP_ID', 'LIBELLE': 'LIBELLE', 'NOM': 'NOM', 'CODE': 'CODE', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'X_coord': 'X_coord', 'Coord_Y': 'Coord_Y', 'long_': 'long_', 'lat': 'lat', });
lyr_Quartiers_kaymor_4.set('fieldAliases', {'QRT_VLG_HA': 'QRT_VLG_HA', 'REG': 'REG', 'DEPT': 'DEPT', 'CAV': 'CAV', 'CCRCA': 'CCRCA', 'COD_REG': 'COD_REG', 'COD_DEPT': 'COD_DEPT', 'COD_CAV': 'COD_CAV', 'COD_CCRCA': 'COD_CCRCA', 'COD_ENTITE': 'COD_ENTITE', 'NUM_ZR': 'NUM_ZR', 'COD_SZR': 'COD_SZR', 'Zone_coron': 'Zone_coron', 'pourcentag': 'pourcentag', });
lyr_VILLAGES_5.set('fieldAliases', {'ENTITY': 'ENTITY', 'LAYER': 'LAYER', 'ELEVATION': 'ELEVATION', 'THICKNESS': 'THICKNESS', 'COLOR': 'COLOR', 'VILLAGE': 'VILLAGE', 'NUM_VILLAG': 'NUM_VILLAG', 'X_UTM': 'X_UTM', 'Y_UTM': 'Y_UTM', 'auxiliary_storage_labeling_labelrotation': 'auxiliary_storage_labeling_labelrotation', });
lyr_commune_limitrophes_6.set('fieldAliases', {'REG': 'REG', 'DEPT': 'DEPT', 'CAV': 'CAV', 'CCRCA': 'CCRCA', 'COD_REG': 'COD_REG', 'COD_DEPT': 'COD_DEPT', 'COD_CAV': 'COD_CAV', 'COD_CCRCA': 'COD_CCRCA', 'COD_ENTITE': 'COD_ENTITE', 'SUPERFICIE': 'SUPERFICIE', 'SUP_HA': 'SUP_HA', 'CCRCA_1': 'CCRCA_1', 'Milieu': 'Milieu', 'Masculin': 'Masculin', 'Feminin': 'Feminin', 'TOTAL': 'TOTAL', 'Code_Reg': 'Code_Reg', 'CodeJoin': 'CodeJoin', 'SUSCOL': 'SUSCOL', 'Densit�': 'Densit�', 'surface': 'surface', 'SURFACD': 'SURFACD', 'densite': 'densite', 'MARSASSOUM': 'MARSASSOUM', });
lyr_COMMUNE_KAYEMOR_7.set('fieldAliases', {'REG': 'REG', 'DEPT': 'DEPT', 'CAV': 'CAV', 'CCRCA': 'CCRCA', 'COD_REG': 'COD_REG', 'COD_DEPT': 'COD_DEPT', 'COD_CAV': 'COD_CAV', 'COD_CCRCA': 'COD_CCRCA', 'COD_ENTITE': 'COD_ENTITE', 'SUPERFICIE': 'SUPERFICIE', 'SUP_HA': 'SUP_HA', 'CCRCA_1': 'CCRCA_1', 'Milieu': 'Milieu', 'Masculin': 'Masculin', 'Feminin': 'Feminin', 'TOTAL': 'TOTAL', 'Code_Reg': 'Code_Reg', 'CodeJoin': 'CodeJoin', 'SUSCOL': 'SUSCOL', 'Densit�': 'Densit�', 'surface': 'surface', 'SURFACD': 'SURFACD', 'densite': 'densite', 'MARSASSOUM': 'MARSASSOUM', });
lyr_ROUTEDEPARTEMENTALE_8.set('fieldAliases', {'Code': 'Code', 'Parcours': 'Parcours', 'X_deb': 'X_deb', 'Y_deb': 'Y_deb', 'X_fin': 'X_fin', 'Y_fin': 'Y_fin', 'Lineaire': 'Lineaire', });
lyr_ROUTESREGIONALES_9.set('fieldAliases', {'Code': 'Code', 'Parcours': 'Parcours', 'X_deb': 'X_deb', 'Y_deb': 'Y_deb', 'X_fin': 'X_fin', 'Y_fin': 'Y_fin', 'Lineaire': 'Lineaire', });
lyr_Solssals2025_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Class_name': 'Class_name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'SUPERFICIE': 'SUPERFICIE', 'POLY_AREA': 'POLY_AREA', 'PERIMETER': 'PERIMETER', });
lyr_solssals2015_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Class_name': 'Class_name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'superficie': 'superficie', });
lyr_Solssals2006_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Class_name': 'Class_name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Superficie': 'Superficie', });
lyr_Solssals1995_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Class_name': 'Class_name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'SUPERFICIE': 'SUPERFICIE', });
lyr_ROUTE_1.set('fieldImages', {'ID': 'Range', 'NEW_CODE': 'Range', 'DENOMINATI': 'TextEdit', 'CLASSIFICA': 'TextEdit', });
lyr_CHEFLIEU_2.set('fieldImages', {'IDENTIFI': 'TextEdit', 'TYPE': 'TextEdit', 'SOUSTYP': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'NOM': 'TextEdit', 'COMMENTA': 'TextEdit', 'REGION': 'TextEdit', 'DEPARTEM': 'TextEdit', 'ARRONDIS': 'TextEdit', 'RANGADM': 'TextEdit', 'COLLECTI': 'TextEdit', 'TOPONYME': 'TextEdit', 'ID': 'TextEdit', 'SRCETOPO': 'TextEdit', 'NOMCOMM': 'TextEdit', });
lyr_CoursdeauBaobolong_3.set('fieldImages', {'OBJECTID': 'Range', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'HYDROP_': 'TextEdit', 'HYDROP_ID': 'TextEdit', 'LIBELLE': 'TextEdit', 'NOM': 'TextEdit', 'CODE': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'X_coord': 'TextEdit', 'Coord_Y': 'TextEdit', 'long_': 'TextEdit', 'lat': 'TextEdit', });
lyr_Quartiers_kaymor_4.set('fieldImages', {'QRT_VLG_HA': 'TextEdit', 'REG': 'TextEdit', 'DEPT': 'TextEdit', 'CAV': 'TextEdit', 'CCRCA': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_DEPT': 'TextEdit', 'COD_CAV': 'TextEdit', 'COD_CCRCA': 'TextEdit', 'COD_ENTITE': 'TextEdit', 'NUM_ZR': 'TextEdit', 'COD_SZR': 'TextEdit', 'Zone_coron': 'TextEdit', 'pourcentag': 'TextEdit', });
lyr_VILLAGES_5.set('fieldImages', {'ENTITY': 'TextEdit', 'LAYER': 'TextEdit', 'ELEVATION': 'TextEdit', 'THICKNESS': 'TextEdit', 'COLOR': 'Range', 'VILLAGE': 'TextEdit', 'NUM_VILLAG': 'TextEdit', 'X_UTM': 'TextEdit', 'Y_UTM': 'TextEdit', 'auxiliary_storage_labeling_labelrotation': 'Hidden', });
lyr_commune_limitrophes_6.set('fieldImages', {'REG': 'TextEdit', 'DEPT': 'TextEdit', 'CAV': 'TextEdit', 'CCRCA': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_DEPT': 'TextEdit', 'COD_CAV': 'TextEdit', 'COD_CCRCA': 'TextEdit', 'COD_ENTITE': 'TextEdit', 'SUPERFICIE': 'TextEdit', 'SUP_HA': 'TextEdit', 'CCRCA_1': 'TextEdit', 'Milieu': 'TextEdit', 'Masculin': 'TextEdit', 'Feminin': 'TextEdit', 'TOTAL': 'TextEdit', 'Code_Reg': 'Range', 'CodeJoin': 'Range', 'SUSCOL': 'TextEdit', 'Densit�': 'TextEdit', 'surface': 'TextEdit', 'SURFACD': 'TextEdit', 'densite': 'TextEdit', 'MARSASSOUM': 'TextEdit', });
lyr_COMMUNE_KAYEMOR_7.set('fieldImages', {'REG': 'TextEdit', 'DEPT': 'TextEdit', 'CAV': 'TextEdit', 'CCRCA': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_DEPT': 'TextEdit', 'COD_CAV': 'TextEdit', 'COD_CCRCA': 'TextEdit', 'COD_ENTITE': 'TextEdit', 'SUPERFICIE': 'TextEdit', 'SUP_HA': 'TextEdit', 'CCRCA_1': 'TextEdit', 'Milieu': 'TextEdit', 'Masculin': 'TextEdit', 'Feminin': 'TextEdit', 'TOTAL': 'TextEdit', 'Code_Reg': 'TextEdit', 'CodeJoin': 'TextEdit', 'SUSCOL': 'TextEdit', 'Densit�': '', 'surface': 'TextEdit', 'SURFACD': 'TextEdit', 'densite': 'TextEdit', 'MARSASSOUM': 'TextEdit', });
lyr_ROUTEDEPARTEMENTALE_8.set('fieldImages', {'Code': 'TextEdit', 'Parcours': 'TextEdit', 'X_deb': 'TextEdit', 'Y_deb': 'TextEdit', 'X_fin': 'TextEdit', 'Y_fin': 'TextEdit', 'Lineaire': 'TextEdit', });
lyr_ROUTESREGIONALES_9.set('fieldImages', {'Code': 'TextEdit', 'Parcours': 'TextEdit', 'X_deb': 'TextEdit', 'Y_deb': 'TextEdit', 'X_fin': 'TextEdit', 'Y_fin': 'TextEdit', 'Lineaire': 'TextEdit', });
lyr_Solssals2025_10.set('fieldImages', {'OBJECTID': '', 'Class_name': '', 'Shape_Leng': '', 'Shape_Area': '', 'SUPERFICIE': '', 'POLY_AREA': '', 'PERIMETER': '', });
lyr_solssals2015_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'Class_name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'superficie': 'TextEdit', });
lyr_Solssals2006_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'Class_name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Superficie': 'TextEdit', });
lyr_Solssals1995_13.set('fieldImages', {'OBJECTID': 'TextEdit', 'Class_name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_ROUTE_1.set('fieldLabels', {'ID': 'no label', 'NEW_CODE': 'no label', 'DENOMINATI': 'no label', 'CLASSIFICA': 'no label', });
lyr_CHEFLIEU_2.set('fieldLabels', {'IDENTIFI': 'no label', 'TYPE': 'no label', 'SOUSTYP': 'no label', 'X': 'no label', 'Y': 'no label', 'NOM': 'no label', 'COMMENTA': 'no label', 'REGION': 'no label', 'DEPARTEM': 'no label', 'ARRONDIS': 'no label', 'RANGADM': 'no label', 'COLLECTI': 'no label', 'TOPONYME': 'no label', 'ID': 'no label', 'SRCETOPO': 'no label', 'NOMCOMM': 'no label', });
lyr_CoursdeauBaobolong_3.set('fieldLabels', {'OBJECTID': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'HYDROP_': 'no label', 'HYDROP_ID': 'no label', 'LIBELLE': 'no label', 'NOM': 'no label', 'CODE': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'X_coord': 'no label', 'Coord_Y': 'no label', 'long_': 'no label', 'lat': 'no label', });
lyr_Quartiers_kaymor_4.set('fieldLabels', {'QRT_VLG_HA': 'no label', 'REG': 'hidden field', 'DEPT': 'inline label - always visible', 'CAV': 'no label', 'CCRCA': 'no label', 'COD_REG': 'no label', 'COD_DEPT': 'no label', 'COD_CAV': 'no label', 'COD_CCRCA': 'no label', 'COD_ENTITE': 'no label', 'NUM_ZR': 'no label', 'COD_SZR': 'no label', 'Zone_coron': 'no label', 'pourcentag': 'no label', });
lyr_VILLAGES_5.set('fieldLabels', {'ENTITY': 'no label', 'LAYER': 'no label', 'ELEVATION': 'no label', 'THICKNESS': 'no label', 'COLOR': 'no label', 'VILLAGE': 'no label', 'NUM_VILLAG': 'no label', 'X_UTM': 'no label', 'Y_UTM': 'no label', });
lyr_commune_limitrophes_6.set('fieldLabels', {'REG': 'no label', 'DEPT': 'no label', 'CAV': 'no label', 'CCRCA': 'no label', 'COD_REG': 'no label', 'COD_DEPT': 'no label', 'COD_CAV': 'no label', 'COD_CCRCA': 'no label', 'COD_ENTITE': 'no label', 'SUPERFICIE': 'no label', 'SUP_HA': 'no label', 'CCRCA_1': 'no label', 'Milieu': 'no label', 'Masculin': 'no label', 'Feminin': 'no label', 'TOTAL': 'no label', 'Code_Reg': 'no label', 'CodeJoin': 'no label', 'SUSCOL': 'no label', 'Densit�': 'no label', 'surface': 'no label', 'SURFACD': 'no label', 'densite': 'no label', 'MARSASSOUM': 'no label', });
lyr_COMMUNE_KAYEMOR_7.set('fieldLabels', {'REG': 'no label', 'DEPT': 'no label', 'CAV': 'no label', 'CCRCA': 'no label', 'COD_REG': 'no label', 'COD_DEPT': 'no label', 'COD_CAV': 'no label', 'COD_CCRCA': 'no label', 'COD_ENTITE': 'no label', 'SUPERFICIE': 'no label', 'SUP_HA': 'no label', 'CCRCA_1': 'no label', 'Milieu': 'no label', 'Masculin': 'no label', 'Feminin': 'no label', 'TOTAL': 'no label', 'Code_Reg': 'no label', 'CodeJoin': 'no label', 'SUSCOL': 'no label', 'Densit�': 'no label', 'surface': 'no label', 'SURFACD': 'no label', 'densite': 'no label', 'MARSASSOUM': 'no label', });
lyr_ROUTEDEPARTEMENTALE_8.set('fieldLabels', {'Code': 'inline label - always visible', 'Parcours': 'header label - visible with data', 'X_deb': 'no label', 'Y_deb': 'no label', 'X_fin': 'no label', 'Y_fin': 'no label', 'Lineaire': 'no label', });
lyr_ROUTESREGIONALES_9.set('fieldLabels', {'Code': 'no label', 'Parcours': 'no label', 'X_deb': 'inline label - visible with data', 'Y_deb': 'no label', 'X_fin': 'no label', 'Y_fin': 'no label', 'Lineaire': 'no label', });
lyr_Solssals2025_10.set('fieldLabels', {'OBJECTID': 'no label', 'Class_name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'SUPERFICIE': 'no label', 'POLY_AREA': 'no label', 'PERIMETER': 'no label', });
lyr_solssals2015_11.set('fieldLabels', {'OBJECTID': 'no label', 'Class_name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'superficie': 'no label', });
lyr_Solssals2006_12.set('fieldLabels', {'OBJECTID': 'no label', 'Class_name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Superficie': 'no label', });
lyr_Solssals1995_13.set('fieldLabels', {'OBJECTID': 'header label - visible with data', 'Class_name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'SUPERFICIE': 'no label', });
lyr_Solssals1995_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});