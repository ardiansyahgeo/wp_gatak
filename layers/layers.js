var wms_layers = [];


        var lyr_googlehybrid_0 = new ol.layer.Tile({
            'title': 'google  hybrid',
            //'type': 'base',
            'opacity': 0.700000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_googleimagery_1 = new ol.layer.Tile({
            'title': 'google imagery',
            //'type': 'base',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_LP2B_2 = new ol.format.GeoJSON();
var features_LP2B_2 = format_LP2B_2.readFeatures(json_LP2B_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LP2B_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LP2B_2.addFeatures(features_LP2B_2);
var lyr_LP2B_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LP2B_2, 
                style: style_LP2B_2,
                popuplayertitle: "LP2B",
                interactive: true,
                title: '<img src="styles/legend/LP2B_2.png" /> LP2B'
            });
var format_PERSILHAKATASTANAH_3 = new ol.format.GeoJSON();
var features_PERSILHAKATASTANAH_3 = format_PERSILHAKATASTANAH_3.readFeatures(json_PERSILHAKATASTANAH_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERSILHAKATASTANAH_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERSILHAKATASTANAH_3.addFeatures(features_PERSILHAKATASTANAH_3);
var lyr_PERSILHAKATASTANAH_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERSILHAKATASTANAH_3, 
                style: style_PERSILHAKATASTANAH_3,
                popuplayertitle: "PERSIL HAK ATAS TANAH",
                interactive: true,
    title: 'PERSIL HAK ATAS TANAH<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_0.png" /> Hak Guna Bangunan<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_1.png" /> Hak Milik<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_2.png" /> Hak Pakai<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_3.png" /> Hak Wakaf<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_4.png" /> Kosong<br />'
        });
var format_POLARUANG_4 = new ol.format.GeoJSON();
var features_POLARUANG_4 = format_POLARUANG_4.readFeatures(json_POLARUANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLARUANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLARUANG_4.addFeatures(features_POLARUANG_4);
var lyr_POLARUANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLARUANG_4, 
                style: style_POLARUANG_4,
                popuplayertitle: "POLA RUANG",
                interactive: true,
    title: 'POLA RUANG<br />\
    <img src="styles/legend/POLARUANG_4_0.png" /> Badan Air (BA)<br />\
    <img src="styles/legend/POLARUANG_4_1.png" /> Badan Jalan (BJ)<br />\
    <img src="styles/legend/POLARUANG_4_2.png" /> Perlindungan Setempat (PS)<br />\
    <img src="styles/legend/POLARUANG_4_3.png" /> Jalur Hijau (RTH 8)<br />\
    <img src="styles/legend/POLARUANG_4_4.png" /> Pemakaman (RTH-7)<br />\
    <img src="styles/legend/POLARUANG_4_5.png" /> Taman RW (RTH-5)<br />\
    <img src="styles/legend/POLARUANG_4_6.png" /> Taman Kelurahan (RTH-4)<br />\
    <img src="styles/legend/POLARUANG_4_7.png" /> Tanaman Pangan (P-1)<br />\
    <img src="styles/legend/POLARUANG_4_8.png" /> Hortikultura (P-2)<br />\
    <img src="styles/legend/POLARUANG_4_9.png" /> Kawasan Peruntukan Industri (KPI)<br />\
    <img src="styles/legend/POLARUANG_4_10.png" /> Perdagangan dan Jasa Skala WP (K-2)<br />\
    <img src="styles/legend/POLARUANG_4_11.png" /> Perdagangan dan Jasa Skala SWP (K-3)<br />\
    <img src="styles/legend/POLARUANG_4_12.png" /> Perkantoran (KT)<br />\
    <img src="styles/legend/POLARUANG_4_13.png" /> Pertahanan dan Keamanan (HK)<br />\
    <img src="styles/legend/POLARUANG_4_14.png" /> Perumahan Kepadatan Rendah (R-4)<br />\
    <img src="styles/legend/POLARUANG_4_15.png" /> Perumahan Kepadatan Sedang (R-3)<br />\
    <img src="styles/legend/POLARUANG_4_16.png" /> Perumahan Kepadatan Tinggi (R-2)<br />\
    <img src="styles/legend/POLARUANG_4_17.png" /> SPU Skala Kecamatan (SPU-2)<br />\
    <img src="styles/legend/POLARUANG_4_18.png" /> SPU Skala Kelurahan (SPU-3)<br />\
    <img src="styles/legend/POLARUANG_4_19.png" /> SPU Skala RW (SPU-4)<br />\
    <img src="styles/legend/POLARUANG_4_20.png" /> Transportasi (TR)<br />'
        });
var format_JARINGANPRASARANALAIN_5 = new ol.format.GeoJSON();
var features_JARINGANPRASARANALAIN_5 = format_JARINGANPRASARANALAIN_5.readFeatures(json_JARINGANPRASARANALAIN_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANPRASARANALAIN_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANPRASARANALAIN_5.addFeatures(features_JARINGANPRASARANALAIN_5);
var lyr_JARINGANPRASARANALAIN_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANPRASARANALAIN_5, 
                style: style_JARINGANPRASARANALAIN_5,
                popuplayertitle: "JARINGAN PRASARANA LAIN",
                interactive: true,
    title: 'JARINGAN PRASARANA LAIN<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_5_0.png" /> Jalur Evakuasi Bencana<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_5_1.png" /> Jaringan Pejalan Kaki<br />'
        });
var format_INFRASTRUKTURPRASARANALAIN_6 = new ol.format.GeoJSON();
var features_INFRASTRUKTURPRASARANALAIN_6 = format_INFRASTRUKTURPRASARANALAIN_6.readFeatures(json_INFRASTRUKTURPRASARANALAIN_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURPRASARANALAIN_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURPRASARANALAIN_6.addFeatures(features_INFRASTRUKTURPRASARANALAIN_6);
var lyr_INFRASTRUKTURPRASARANALAIN_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURPRASARANALAIN_6, 
                style: style_INFRASTRUKTURPRASARANALAIN_6,
                popuplayertitle: "INFRASTRUKTUR PRASARANA LAIN",
                interactive: true,
    title: 'INFRASTRUKTUR PRASARANA LAIN<br />\
    <img src="styles/legend/INFRASTRUKTURPRASARANALAIN_6_0.png" /> Tempat Evakuasi Sementara<br />'
        });
var format_INFRASTRUKTURPERSAMPAHAN_7 = new ol.format.GeoJSON();
var features_INFRASTRUKTURPERSAMPAHAN_7 = format_INFRASTRUKTURPERSAMPAHAN_7.readFeatures(json_INFRASTRUKTURPERSAMPAHAN_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURPERSAMPAHAN_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURPERSAMPAHAN_7.addFeatures(features_INFRASTRUKTURPERSAMPAHAN_7);
var lyr_INFRASTRUKTURPERSAMPAHAN_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURPERSAMPAHAN_7, 
                style: style_INFRASTRUKTURPERSAMPAHAN_7,
                popuplayertitle: "INFRASTRUKTUR PERSAMPAHAN",
                interactive: true,
    title: 'INFRASTRUKTUR PERSAMPAHAN<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_7_0.png" /> Tempat Penampungan Sementara (TPS)<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_7_1.png" /> Tempat Pengelolaan Sampah Reuse, Reduce, Recycle (TPS3R)<br />'
        });
var format_JARINGANSDAIR_8 = new ol.format.GeoJSON();
var features_JARINGANSDAIR_8 = format_JARINGANSDAIR_8.readFeatures(json_JARINGANSDAIR_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANSDAIR_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANSDAIR_8.addFeatures(features_JARINGANSDAIR_8);
var lyr_JARINGANSDAIR_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANSDAIR_8, 
                style: style_JARINGANSDAIR_8,
                popuplayertitle: "JARINGAN SD AIR",
                interactive: true,
    title: 'JARINGAN SD AIR<br />\
    <img src="styles/legend/JARINGANSDAIR_8_0.png" /> Jaringan Irigasi Primer<br />\
    <img src="styles/legend/JARINGANSDAIR_8_1.png" /> Jaringan Irigasi Sekunder<br />\
    <img src="styles/legend/JARINGANSDAIR_8_2.png" /> Jaringan Irigasi Tersier<br />'
        });
var format_INFRASTRUKTURSDAIR_9 = new ol.format.GeoJSON();
var features_INFRASTRUKTURSDAIR_9 = format_INFRASTRUKTURSDAIR_9.readFeatures(json_INFRASTRUKTURSDAIR_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURSDAIR_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURSDAIR_9.addFeatures(features_INFRASTRUKTURSDAIR_9);
var lyr_INFRASTRUKTURSDAIR_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURSDAIR_9, 
                style: style_INFRASTRUKTURSDAIR_9,
                popuplayertitle: "INFRASTRUKTUR SD AIR",
                interactive: true,
    title: 'INFRASTRUKTUR SD AIR<br />\
    <img src="styles/legend/INFRASTRUKTURSDAIR_9_0.png" /> Pintu Air<br />\
    <img src="styles/legend/INFRASTRUKTURSDAIR_9_1.png" /> Prasarana Irigasi<br />'
        });
var format_INFRASTRUKTURTELEKOMUNIKASI_10 = new ol.format.GeoJSON();
var features_INFRASTRUKTURTELEKOMUNIKASI_10 = format_INFRASTRUKTURTELEKOMUNIKASI_10.readFeatures(json_INFRASTRUKTURTELEKOMUNIKASI_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURTELEKOMUNIKASI_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURTELEKOMUNIKASI_10.addFeatures(features_INFRASTRUKTURTELEKOMUNIKASI_10);
var lyr_INFRASTRUKTURTELEKOMUNIKASI_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURTELEKOMUNIKASI_10, 
                style: style_INFRASTRUKTURTELEKOMUNIKASI_10,
                popuplayertitle: "INFRASTRUKTUR TELEKOMUNIKASI",
                interactive: true,
    title: 'INFRASTRUKTUR TELEKOMUNIKASI<br />\
    <img src="styles/legend/INFRASTRUKTURTELEKOMUNIKASI_10_0.png" /> Kotak Pembagi<br />\
    <img src="styles/legend/INFRASTRUKTURTELEKOMUNIKASI_10_1.png" /> Menara Base Transceiver Station (BTS)<br />'
        });
var format_JARINGANLIMBAH_11 = new ol.format.GeoJSON();
var features_JARINGANLIMBAH_11 = format_JARINGANLIMBAH_11.readFeatures(json_JARINGANLIMBAH_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANLIMBAH_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANLIMBAH_11.addFeatures(features_JARINGANLIMBAH_11);
var lyr_JARINGANLIMBAH_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANLIMBAH_11, 
                style: style_JARINGANLIMBAH_11,
                popuplayertitle: "JARINGAN LIMBAH",
                interactive: true,
    title: 'JARINGAN LIMBAH<br />\
    <img src="styles/legend/JARINGANLIMBAH_11_0.png" /> <br />'
        });
var format_INFRASTRUKTURLIMBAH_12 = new ol.format.GeoJSON();
var features_INFRASTRUKTURLIMBAH_12 = format_INFRASTRUKTURLIMBAH_12.readFeatures(json_INFRASTRUKTURLIMBAH_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURLIMBAH_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURLIMBAH_12.addFeatures(features_INFRASTRUKTURLIMBAH_12);
var lyr_INFRASTRUKTURLIMBAH_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURLIMBAH_12, 
                style: style_INFRASTRUKTURLIMBAH_12,
                popuplayertitle: "INFRASTRUKTUR LIMBAH",
                interactive: true,
    title: 'INFRASTRUKTUR LIMBAH<br />\
    <img src="styles/legend/INFRASTRUKTURLIMBAH_12_0.png" /> IPAL Skala Kawasan Tertentu/Permukiman<br />'
        });
var format_JARINGANENERGI_13 = new ol.format.GeoJSON();
var features_JARINGANENERGI_13 = format_JARINGANENERGI_13.readFeatures(json_JARINGANENERGI_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANENERGI_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANENERGI_13.addFeatures(features_JARINGANENERGI_13);
var lyr_JARINGANENERGI_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANENERGI_13, 
                style: style_JARINGANENERGI_13,
                popuplayertitle: "JARINGAN ENERGI",
                interactive: true,
    title: 'JARINGAN ENERGI<br />\
    <img src="styles/legend/JARINGANENERGI_13_0.png" /> Saluran Udara Tegangan Menengah (SUTM)<br />\
    <img src="styles/legend/JARINGANENERGI_13_1.png" /> Saluran Udara Tegangan Rendah (SUTR)<br />\
    <img src="styles/legend/JARINGANENERGI_13_2.png" /> Saluran Udara Tegangan Tinggi (SUTT)<br />'
        });
var format_INFRASTRUKTURENERGI_14 = new ol.format.GeoJSON();
var features_INFRASTRUKTURENERGI_14 = format_INFRASTRUKTURENERGI_14.readFeatures(json_INFRASTRUKTURENERGI_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURENERGI_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURENERGI_14.addFeatures(features_INFRASTRUKTURENERGI_14);
var lyr_INFRASTRUKTURENERGI_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURENERGI_14, 
                style: style_INFRASTRUKTURENERGI_14,
                popuplayertitle: "INFRASTRUKTUR ENERGI",
                interactive: true,
    title: 'INFRASTRUKTUR ENERGI<br />\
    <img src="styles/legend/INFRASTRUKTURENERGI_14_0.png" /> Gardu Distribusi<br />'
        });
var format_JARINGANDRAINASE_15 = new ol.format.GeoJSON();
var features_JARINGANDRAINASE_15 = format_JARINGANDRAINASE_15.readFeatures(json_JARINGANDRAINASE_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANDRAINASE_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANDRAINASE_15.addFeatures(features_JARINGANDRAINASE_15);
var lyr_JARINGANDRAINASE_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANDRAINASE_15, 
                style: style_JARINGANDRAINASE_15,
                popuplayertitle: "JARINGAN DRAINASE",
                interactive: true,
    title: 'JARINGAN DRAINASE<br />\
    <img src="styles/legend/JARINGANDRAINASE_15_0.png" /> Jaringan Drainase Primer<br />\
    <img src="styles/legend/JARINGANDRAINASE_15_1.png" /> Jaringan Drainase Sekunder<br />\
    <img src="styles/legend/JARINGANDRAINASE_15_2.png" /> Jaringan Drainase Tersier<br />'
        });
var format_INFRASTRUKTURDRAINASE_16 = new ol.format.GeoJSON();
var features_INFRASTRUKTURDRAINASE_16 = format_INFRASTRUKTURDRAINASE_16.readFeatures(json_INFRASTRUKTURDRAINASE_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURDRAINASE_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURDRAINASE_16.addFeatures(features_INFRASTRUKTURDRAINASE_16);
var lyr_INFRASTRUKTURDRAINASE_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURDRAINASE_16, 
                style: style_INFRASTRUKTURDRAINASE_16,
                popuplayertitle: "INFRASTRUKTUR DRAINASE",
                interactive: true,
                title: '<img src="styles/legend/INFRASTRUKTURDRAINASE_16.png" /> INFRASTRUKTUR DRAINASE'
            });
var format_JARINGANAIRMINUM_17 = new ol.format.GeoJSON();
var features_JARINGANAIRMINUM_17 = format_JARINGANAIRMINUM_17.readFeatures(json_JARINGANAIRMINUM_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANAIRMINUM_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANAIRMINUM_17.addFeatures(features_JARINGANAIRMINUM_17);
var lyr_JARINGANAIRMINUM_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANAIRMINUM_17, 
                style: style_JARINGANAIRMINUM_17,
                popuplayertitle: "JARINGAN AIR MINUM",
                interactive: true,
    title: 'JARINGAN AIR MINUM<br />\
    <img src="styles/legend/JARINGANAIRMINUM_17_0.png" /> Jaringan Distribusi Pembagi<br />'
        });
var format_JARINGANTRANSPORTASI_18 = new ol.format.GeoJSON();
var features_JARINGANTRANSPORTASI_18 = format_JARINGANTRANSPORTASI_18.readFeatures(json_JARINGANTRANSPORTASI_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANTRANSPORTASI_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANTRANSPORTASI_18.addFeatures(features_JARINGANTRANSPORTASI_18);
var lyr_JARINGANTRANSPORTASI_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANTRANSPORTASI_18, 
                style: style_JARINGANTRANSPORTASI_18,
                popuplayertitle: "JARINGAN TRANSPORTASI",
                interactive: true,
    title: 'JARINGAN TRANSPORTASI<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_0.png" /> Jalan Arteri Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_1.png" /> Jalan Kolektor Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_2.png" /> Jalan Kolektor Sekunder<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_3.png" /> Jalan Lingkungan Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_4.png" /> Jalan Lokal Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_5.png" /> Jalan Tol<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_18_6.png" /> Jaringan Jalur Kereta Api Antarkota<br />'
        });
var format_INFRASTRUKTURTRANSPORTASI_19 = new ol.format.GeoJSON();
var features_INFRASTRUKTURTRANSPORTASI_19 = format_INFRASTRUKTURTRANSPORTASI_19.readFeatures(json_INFRASTRUKTURTRANSPORTASI_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURTRANSPORTASI_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURTRANSPORTASI_19.addFeatures(features_INFRASTRUKTURTRANSPORTASI_19);
var lyr_INFRASTRUKTURTRANSPORTASI_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURTRANSPORTASI_19, 
                style: style_INFRASTRUKTURTRANSPORTASI_19,
                popuplayertitle: "INFRASTRUKTUR TRANSPORTASI",
                interactive: true,
    title: 'INFRASTRUKTUR TRANSPORTASI<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_19_0.png" /> Halte<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_19_1.png" /> Jembatan<br />\
    <img src="styles/legend/INFRASTRUKTURTRANSPORTASI_19_2.png" /> Stasiun Penumpang Kecil<br />'
        });
var format_PUSATPELAYANAN_20 = new ol.format.GeoJSON();
var features_PUSATPELAYANAN_20 = format_PUSATPELAYANAN_20.readFeatures(json_PUSATPELAYANAN_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUSATPELAYANAN_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUSATPELAYANAN_20.addFeatures(features_PUSATPELAYANAN_20);
var lyr_PUSATPELAYANAN_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUSATPELAYANAN_20, 
                style: style_PUSATPELAYANAN_20,
                popuplayertitle: "PUSAT PELAYANAN",
                interactive: true,
    title: 'PUSAT PELAYANAN<br />\
    <img src="styles/legend/PUSATPELAYANAN_20_0.png" /> Pusat Pelayanan Kota/Kawasan Perkotaan<br />\
    <img src="styles/legend/PUSATPELAYANAN_20_1.png" /> Pusat Lingkungan Kelurahan/Desa<br />\
    <img src="styles/legend/PUSATPELAYANAN_20_2.png" /> Sub Pusat Pelayanan Kota/Kawasan Perkotaan<br />'
        });
var format_BATASSWPDANBLOK_21 = new ol.format.GeoJSON();
var features_BATASSWPDANBLOK_21 = format_BATASSWPDANBLOK_21.readFeatures(json_BATASSWPDANBLOK_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASSWPDANBLOK_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASSWPDANBLOK_21.addFeatures(features_BATASSWPDANBLOK_21);
var lyr_BATASSWPDANBLOK_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASSWPDANBLOK_21, 
                style: style_BATASSWPDANBLOK_21,
                popuplayertitle: "BATAS SWP DAN BLOK",
                interactive: true,
                title: '<img src="styles/legend/BATASSWPDANBLOK_21.png" /> BATAS SWP DAN BLOK'
            });
var format_BATASDESA_22 = new ol.format.GeoJSON();
var features_BATASDESA_22 = format_BATASDESA_22.readFeatures(json_BATASDESA_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASDESA_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASDESA_22.addFeatures(features_BATASDESA_22);
var lyr_BATASDESA_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASDESA_22, 
                style: style_BATASDESA_22,
                popuplayertitle: "BATAS DESA",
                interactive: true,
                title: '<img src="styles/legend/BATASDESA_22.png" /> BATAS DESA'
            });
var group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN = new ol.layer.Group({
                                layers: [lyr_PUSATPELAYANAN_20,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG SISTEM PUSAT PELAYANAN"});
var group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI = new ol.layer.Group({
                                layers: [lyr_JARINGANTRANSPORTASI_18,lyr_INFRASTRUKTURTRANSPORTASI_19,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG SISTEM TRANSPORTASI"});
var group_RENCANASTRUKTURRUANGAIRMINUM = new ol.layer.Group({
                                layers: [lyr_JARINGANAIRMINUM_17,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG AIR MINUM"});
var group_RENCANASTRUKTURRUANGDRAINASE = new ol.layer.Group({
                                layers: [lyr_JARINGANDRAINASE_15,lyr_INFRASTRUKTURDRAINASE_16,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG DRAINASE"});
var group_RENCANASTRUKTURRUANGENERGI = new ol.layer.Group({
                                layers: [lyr_JARINGANENERGI_13,lyr_INFRASTRUKTURENERGI_14,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG ENERGI"});
var group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3 = new ol.layer.Group({
                                layers: [lyr_JARINGANLIMBAH_11,lyr_INFRASTRUKTURLIMBAH_12,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG AIR LIMBAH DAN B3"});
var group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURTELEKOMUNIKASI_10,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG AIR TELEKOMUNIKASI"});
var group_RENCANASTRUKTURRUANGSUMBERDAYAAIR = new ol.layer.Group({
                                layers: [lyr_JARINGANSDAIR_8,lyr_INFRASTRUKTURSDAIR_9,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG SUMBER DAYA AIR"});
var group_RENCANASTRUKTURRUANGPERSAMPAHAN = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURPERSAMPAHAN_7,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG PERSAMPAHAN"});
var group_RENCANASTRUKTURRUANGPRASARANALAIN = new ol.layer.Group({
                                layers: [lyr_JARINGANPRASARANALAIN_5,lyr_INFRASTRUKTURPRASARANALAIN_6,],
                                fold: "close",
                                title: "RENCANA STRUKTUR RUANG PRASARANA LAIN"});

lyr_googlehybrid_0.setVisible(false);lyr_googleimagery_1.setVisible(true);lyr_LP2B_2.setVisible(false);lyr_PERSILHAKATASTANAH_3.setVisible(false);lyr_POLARUANG_4.setVisible(true);lyr_JARINGANPRASARANALAIN_5.setVisible(false);lyr_INFRASTRUKTURPRASARANALAIN_6.setVisible(false);lyr_INFRASTRUKTURPERSAMPAHAN_7.setVisible(false);lyr_JARINGANSDAIR_8.setVisible(false);lyr_INFRASTRUKTURSDAIR_9.setVisible(false);lyr_INFRASTRUKTURTELEKOMUNIKASI_10.setVisible(false);lyr_JARINGANLIMBAH_11.setVisible(false);lyr_INFRASTRUKTURLIMBAH_12.setVisible(false);lyr_JARINGANENERGI_13.setVisible(false);lyr_INFRASTRUKTURENERGI_14.setVisible(false);lyr_JARINGANDRAINASE_15.setVisible(false);lyr_INFRASTRUKTURDRAINASE_16.setVisible(false);lyr_JARINGANAIRMINUM_17.setVisible(false);lyr_JARINGANTRANSPORTASI_18.setVisible(false);lyr_INFRASTRUKTURTRANSPORTASI_19.setVisible(false);lyr_PUSATPELAYANAN_20.setVisible(false);lyr_BATASSWPDANBLOK_21.setVisible(true);lyr_BATASDESA_22.setVisible(true);
var layersList = [lyr_googlehybrid_0,lyr_googleimagery_1,lyr_LP2B_2,lyr_PERSILHAKATASTANAH_3,lyr_POLARUANG_4,group_RENCANASTRUKTURRUANGPRASARANALAIN,group_RENCANASTRUKTURRUANGPERSAMPAHAN,group_RENCANASTRUKTURRUANGSUMBERDAYAAIR,group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI,group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3,group_RENCANASTRUKTURRUANGENERGI,group_RENCANASTRUKTURRUANGDRAINASE,group_RENCANASTRUKTURRUANGAIRMINUM,group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI,group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN,lyr_BATASSWPDANBLOK_21,lyr_BATASDESA_22];
lyr_LP2B_2.set('fieldAliases', {'LP2B': 'LP2B', });
lyr_PERSILHAKATASTANAH_3.set('fieldAliases', {'ID': 'ID', 'KODEWILAYA': 'KODEWILAYA', 'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'TIPEPRODUK': 'TIPEPRODUK', 'TAHUN': 'TAHUN', 'NIB': 'NIB', 'LUASTERTUL': 'LUASTERTUL', 'LUASPETA': 'LUASPETA', 'SUMBERGEOM': 'SUMBERGEOM', 'ALATUKUR': 'ALATUKUR', 'PENGGUNAAN': 'PENGGUNAAN', 'METODUKUR': 'METODUKUR', });
lyr_POLARUANG_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'NAMZON': 'Nama Zona', 'KODZON': 'Kode Zona', 'NAMSZN': 'Nama Sub-Zona', 'KODSZN': 'Kode Sub-Zona', 'JNSRPR': 'Jenis Rencana Pola Ruang', 'KODEWP': 'Kode WP', 'KODSWP': 'Kode SWP', 'KODBLK': 'Kode Blok', 'KODSBL': 'Kode Sub-Blok', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'WADMKC': 'Wilayah Administrasi Kecamatan', 'WADMKD': 'Wilayah Administrasi Kelurahan/Desa', 'KKOP_1': 'Kawasan Keselamatan Operasi Penerbangan', 'LP2B_2': 'Lahan Pertanian Pangan Berkelanjutan', 'KRB_03': 'Kawasan Rawan Bencana', 'TOD_04': 'Kawasan Berorientasi Transit', 'TEB_05': 'Tempat Evakuasi Bencana', 'PUSLIT': 'Pusat Penelitian', 'CAGBUD': 'Kawasan Cagar Budaya', 'RESAIR': 'Kawasan Resapan Air', 'KSMPDN': 'Kawasan Sempadan', 'HANKAM': 'Kawasan Pertahanan dan Keamanan', 'KKARST': 'Kawasan Karst', 'PTBGMB': 'Kawasan Pertambangan Mineral dan Batubara', 'MGRSAT': 'Kawasan Migrasi Satwa', 'RDBUMI': 'Ruang Dalam Bumi', 'TPZ_00': 'Teknik Pengaturan Zonasi', 'REMARK': 'Catatan', 'LUASHA': 'Luas Area', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'LP2B': 'LP2B', 'idjoin': 'idjoin', 'label_kode': 'label_kode', });
lyr_JARINGANPRASARANALAIN_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURPRASARANALAIN_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_INFRASTRUKTURPERSAMPAHAN_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANSDAIR_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURSDAIR_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANLIMBAH_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURLIMBAH_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANENERGI_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURENERGI_14.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANDRAINASE_15.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURDRAINASE_16.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANAIRMINUM_17.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_JARINGANTRANSPORTASI_18.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURTRANSPORTASI_19.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_PUSATPELAYANAN_20.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_BATASSWPDANBLOK_21.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SWP': 'SWP', 'BLOK': 'BLOK', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', });
lyr_BATASDESA_22.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'F_luas_ha': 'F_luas_ha', 'luas_ha': 'luas_ha', });
lyr_LP2B_2.set('fieldImages', {'LP2B': 'TextEdit', });
lyr_PERSILHAKATASTANAH_3.set('fieldImages', {'ID': 'TextEdit', 'KODEWILAYA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'TIPEPRODUK': 'TextEdit', 'TAHUN': 'TextEdit', 'NIB': 'TextEdit', 'LUASTERTUL': 'TextEdit', 'LUASPETA': 'TextEdit', 'SUMBERGEOM': 'TextEdit', 'ALATUKUR': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'METODUKUR': 'TextEdit', });
lyr_POLARUANG_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'NAMZON': 'TextEdit', 'KODZON': 'ValueMap', 'NAMSZN': 'Range', 'KODSZN': 'TextEdit', 'JNSRPR': 'ValueMap', 'KODEWP': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', 'KODSBL': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'KKOP_1': 'ValueMap', 'LP2B_2': 'ValueMap', 'KRB_03': 'ValueMap', 'TOD_04': 'ValueMap', 'TEB_05': 'ValueMap', 'PUSLIT': 'ValueMap', 'CAGBUD': 'ValueMap', 'RESAIR': 'ValueMap', 'KSMPDN': 'ValueMap', 'HANKAM': 'ValueMap', 'KKARST': 'ValueMap', 'PTBGMB': 'ValueMap', 'MGRSAT': 'ValueMap', 'RDBUMI': 'ValueMap', 'TPZ_00': 'TextEdit', 'REMARK': 'TextEdit', 'LUASHA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'LP2B': 'TextEdit', 'idjoin': 'Range', 'label_kode': 'TextEdit', });
lyr_JARINGANPRASARANALAIN_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURPRASARANALAIN_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_INFRASTRUKTURPERSAMPAHAN_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANSDAIR_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURSDAIR_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANLIMBAH_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURLIMBAH_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANENERGI_13.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURENERGI_14.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANDRAINASE_15.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURDRAINASE_16.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', });
lyr_JARINGANAIRMINUM_17.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_JARINGANTRANSPORTASI_18.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURTRANSPORTASI_19.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_PUSATPELAYANAN_20.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_BATASSWPDANBLOK_21.set('fieldImages', {'OBJECTID': 'TextEdit', 'SWP': 'TextEdit', 'BLOK': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', });
lyr_BATASDESA_22.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'F_luas_ha': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_LP2B_2.set('fieldLabels', {'LP2B': 'inline label - always visible', });
lyr_PERSILHAKATASTANAH_3.set('fieldLabels', {'ID': 'inline label - always visible', 'KODEWILAYA': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'KELURAHAN': 'inline label - always visible', 'TIPEHAK': 'inline label - always visible', 'TIPEPRODUK': 'inline label - always visible', 'TAHUN': 'inline label - always visible', 'NIB': 'inline label - always visible', 'LUASTERTUL': 'inline label - always visible', 'LUASPETA': 'inline label - always visible', 'SUMBERGEOM': 'inline label - always visible', 'ALATUKUR': 'inline label - always visible', 'PENGGUNAAN': 'inline label - always visible', 'METODUKUR': 'inline label - always visible', });
lyr_POLARUANG_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'NAMZON': 'inline label - always visible', 'KODZON': 'inline label - always visible', 'NAMSZN': 'inline label - always visible', 'KODSZN': 'inline label - always visible', 'JNSRPR': 'inline label - always visible', 'KODEWP': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', 'KODSBL': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'KKOP_1': 'inline label - always visible', 'LP2B_2': 'inline label - always visible', 'KRB_03': 'inline label - always visible', 'TOD_04': 'inline label - always visible', 'TEB_05': 'inline label - always visible', 'PUSLIT': 'inline label - always visible', 'CAGBUD': 'inline label - always visible', 'RESAIR': 'inline label - always visible', 'KSMPDN': 'inline label - always visible', 'HANKAM': 'inline label - always visible', 'KKARST': 'inline label - always visible', 'PTBGMB': 'inline label - always visible', 'MGRSAT': 'inline label - always visible', 'RDBUMI': 'inline label - always visible', 'TPZ_00': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'LUASHA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'LP2B': 'inline label - always visible', 'idjoin': 'inline label - always visible', 'label_kode': 'no label', });
lyr_JARINGANPRASARANALAIN_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURPRASARANALAIN_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_INFRASTRUKTURPERSAMPAHAN_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANSDAIR_8.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURSDAIR_9.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_INFRASTRUKTURTELEKOMUNIKASI_10.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANLIMBAH_11.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURLIMBAH_12.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANENERGI_13.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURENERGI_14.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANDRAINASE_15.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURDRAINASE_16.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANAIRMINUM_17.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_JARINGANTRANSPORTASI_18.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURTRANSPORTASI_19.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_PUSATPELAYANAN_20.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_BATASSWPDANBLOK_21.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SWP': 'inline label - always visible', 'BLOK': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', });
lyr_BATASDESA_22.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'F_luas_ha': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BATASDESA_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});