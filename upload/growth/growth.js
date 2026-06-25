const REFERENCE_DATA = [{"sex":"男","metric":"身高","month":0,"values":{"-3SD":45.4,"-2SD":47.3,"-1SD":49.2,"median":51.2,"+1SD":53.1,"+2SD":55,"+3SD":56.9}},{"sex":"男","metric":"身高","month":1,"values":{"-3SD":49.1,"-2SD":51.1,"-1SD":53.1,"median":55.1,"+1SD":57.2,"+2SD":59.2,"+3SD":61.2}},{"sex":"男","metric":"身高","month":2,"values":{"-3SD":52.6,"-2SD":54.7,"-1SD":56.8,"median":59,"+1SD":61.1,"+2SD":63.2,"+3SD":65.4}},{"sex":"男","metric":"身高","month":3,"values":{"-3SD":55.5,"-2SD":57.8,"-1SD":60,"median":62.2,"+1SD":64.4,"+2SD":66.6,"+3SD":68.9}},{"sex":"男","metric":"身高","month":4,"values":{"-3SD":58,"-2SD":60.3,"-1SD":62.5,"median":64.8,"+1SD":67.1,"+2SD":69.4,"+3SD":71.7}},{"sex":"男","metric":"身高","month":5,"values":{"-3SD":59.9,"-2SD":62.3,"-1SD":64.6,"median":66.9,"+1SD":69.3,"+2SD":71.6,"+3SD":74}},{"sex":"男","metric":"身高","month":6,"values":{"-3SD":61.6,"-2SD":64,"-1SD":66.3,"median":68.7,"+1SD":71.1,"+2SD":73.5,"+3SD":75.9}},{"sex":"男","metric":"身高","month":7,"values":{"-3SD":63,"-2SD":65.4,"-1SD":67.9,"median":70.3,"+1SD":72.7,"+2SD":75.1,"+3SD":77.6}},{"sex":"男","metric":"身高","month":8,"values":{"-3SD":64.3,"-2SD":66.8,"-1SD":69.3,"median":71.7,"+1SD":74.2,"+2SD":76.7,"+3SD":79.1}},{"sex":"男","metric":"身高","month":9,"values":{"-3SD":65.5,"-2SD":68,"-1SD":70.5,"median":73.1,"+1SD":75.6,"+2SD":78.1,"+3SD":80.6}},{"sex":"男","metric":"身高","month":10,"values":{"-3SD":66.7,"-2SD":69.2,"-1SD":71.8,"median":74.3,"+1SD":76.9,"+2SD":79.4,"+3SD":82}},{"sex":"男","metric":"身高","month":11,"values":{"-3SD":67.8,"-2SD":70.3,"-1SD":72.9,"median":75.5,"+1SD":78.1,"+2SD":80.7,"+3SD":83.3}},{"sex":"男","metric":"身高","month":12,"values":{"-3SD":68.8,"-2SD":71.4,"-1SD":74.1,"median":76.7,"+1SD":79.3,"+2SD":81.9,"+3SD":84.6}},{"sex":"男","metric":"身高","month":13,"values":{"-3SD":69.8,"-2SD":72.5,"-1SD":75.1,"median":77.8,"+1SD":80.5,"+2SD":83.1,"+3SD":85.8}},{"sex":"男","metric":"身高","month":14,"values":{"-3SD":70.8,"-2SD":73.5,"-1SD":76.2,"median":78.9,"+1SD":81.6,"+2SD":84.3,"+3SD":87}},{"sex":"男","metric":"身高","month":15,"values":{"-3SD":71.7,"-2SD":74.5,"-1SD":77.2,"median":80,"+1SD":82.7,"+2SD":85.5,"+3SD":88.2}},{"sex":"男","metric":"身高","month":16,"values":{"-3SD":72.7,"-2SD":75.5,"-1SD":78.2,"median":81,"+1SD":83.8,"+2SD":86.6,"+3SD":89.4}},{"sex":"男","metric":"身高","month":17,"values":{"-3SD":73.6,"-2SD":76.4,"-1SD":79.2,"median":82.1,"+1SD":84.9,"+2SD":87.7,"+3SD":90.5}},{"sex":"男","metric":"身高","month":18,"values":{"-3SD":74.5,"-2SD":77.4,"-1SD":80.2,"median":83.1,"+1SD":86,"+2SD":88.8,"+3SD":91.7}},{"sex":"男","metric":"身高","month":19,"values":{"-3SD":75.4,"-2SD":78.3,"-1SD":81.2,"median":84.1,"+1SD":87,"+2SD":89.9,"+3SD":92.8}},{"sex":"男","metric":"身高","month":20,"values":{"-3SD":76.3,"-2SD":79.2,"-1SD":82.2,"median":85.1,"+1SD":88,"+2SD":91,"+3SD":93.9}},{"sex":"男","metric":"身高","month":21,"values":{"-3SD":77.1,"-2SD":80.1,"-1SD":83.1,"median":86.1,"+1SD":89.1,"+2SD":92,"+3SD":95}},{"sex":"男","metric":"身高","month":22,"values":{"-3SD":78,"-2SD":81,"-1SD":84,"median":87,"+1SD":90.1,"+2SD":93.1,"+3SD":96.1}},{"sex":"男","metric":"身高","month":23,"values":{"-3SD":78.8,"-2SD":81.9,"-1SD":84.9,"median":88,"+1SD":91,"+2SD":94.1,"+3SD":97.2}},{"sex":"男","metric":"身高","month":24,"values":{"-3SD":78.9,"-2SD":82,"-1SD":85.1,"median":88.2,"+1SD":91.3,"+2SD":94.4,"+3SD":97.5}},{"sex":"男","metric":"身高","month":27,"values":{"-3SD":81.2,"-2SD":84.4,"-1SD":87.6,"median":90.8,"+1SD":94,"+2SD":97.2,"+3SD":100.4}},{"sex":"男","metric":"身高","month":30,"values":{"-3SD":83.3,"-2SD":86.6,"-1SD":89.9,"median":93.2,"+1SD":96.5,"+2SD":99.8,"+3SD":103.1}},{"sex":"男","metric":"身高","month":33,"values":{"-3SD":85.2,"-2SD":88.6,"-1SD":92,"median":95.4,"+1SD":98.8,"+2SD":102.2,"+3SD":105.6}},{"sex":"男","metric":"身高","month":36,"values":{"-3SD":87,"-2SD":90.5,"-1SD":94,"median":97.5,"+1SD":101,"+2SD":104.5,"+3SD":108}},{"sex":"男","metric":"身高","month":39,"values":{"-3SD":88.6,"-2SD":92.2,"-1SD":95.9,"median":99.5,"+1SD":103.1,"+2SD":106.7,"+3SD":110.3}},{"sex":"男","metric":"身高","month":42,"values":{"-3SD":90.3,"-2SD":93.9,"-1SD":97.6,"median":101.3,"+1SD":105,"+2SD":108.7,"+3SD":112.4}},{"sex":"男","metric":"身高","month":45,"values":{"-3SD":91.8,"-2SD":95.6,"-1SD":99.4,"median":103.1,"+1SD":106.9,"+2SD":110.7,"+3SD":114.5}},{"sex":"男","metric":"身高","month":48,"values":{"-3SD":93.3,"-2SD":97.2,"-1SD":101,"median":104.9,"+1SD":108.8,"+2SD":112.6,"+3SD":116.5}},{"sex":"男","metric":"身高","month":51,"values":{"-3SD":94.8,"-2SD":98.8,"-1SD":102.7,"median":106.6,"+1SD":110.6,"+2SD":114.5,"+3SD":118.5}},{"sex":"男","metric":"身高","month":54,"values":{"-3SD":96.3,"-2SD":100.3,"-1SD":104.4,"median":108.4,"+1SD":112.4,"+2SD":116.5,"+3SD":120.5}},{"sex":"男","metric":"身高","month":57,"values":{"-3SD":97.8,"-2SD":102,"-1SD":106.1,"median":110.2,"+1SD":114.3,"+2SD":118.4,"+3SD":122.5}},{"sex":"男","metric":"身高","month":60,"values":{"-3SD":99.4,"-2SD":103.6,"-1SD":107.8,"median":112,"+1SD":116.2,"+2SD":120.4,"+3SD":124.6}},{"sex":"男","metric":"身高","month":63,"values":{"-3SD":100.9,"-2SD":105.2,"-1SD":109.5,"median":113.7,"+1SD":118,"+2SD":122.3,"+3SD":126.6}},{"sex":"男","metric":"身高","month":66,"values":{"-3SD":102.3,"-2SD":106.7,"-1SD":111.1,"median":115.5,"+1SD":119.8,"+2SD":124.2,"+3SD":128.6}},{"sex":"男","metric":"身高","month":69,"values":{"-3SD":103.8,"-2SD":108.2,"-1SD":112.7,"median":117.1,"+1SD":121.6,"+2SD":126.1,"+3SD":130.5}},{"sex":"男","metric":"身高","month":72,"values":{"-3SD":105.2,"-2SD":109.7,"-1SD":114.3,"median":118.8,"+1SD":123.3,"+2SD":127.9,"+3SD":132.4}},{"sex":"男","metric":"身高","month":75,"values":{"-3SD":106.5,"-2SD":111.2,"-1SD":115.8,"median":120.4,"+1SD":125,"+2SD":129.7,"+3SD":134.3}},{"sex":"男","metric":"身高","month":78,"values":{"-3SD":107.9,"-2SD":112.6,"-1SD":117.3,"median":122,"+1SD":126.7,"+2SD":131.4,"+3SD":136.1}},{"sex":"男","metric":"身高","month":81,"values":{"-3SD":109.2,"-2SD":113.9,"-1SD":118.7,"median":123.5,"+1SD":128.3,"+2SD":133.1,"+3SD":137.9}},{"sex":"女","metric":"身高","month":0,"values":{"-3SD":44.7,"-2SD":46.6,"-1SD":48.4,"median":50.3,"+1SD":52.2,"+2SD":54.1,"+3SD":55.9}},{"sex":"女","metric":"身高","month":1,"values":{"-3SD":48.2,"-2SD":50.1,"-1SD":52.1,"median":54.1,"+1SD":56.1,"+2SD":58.1,"+3SD":60}},{"sex":"女","metric":"身高","month":2,"values":{"-3SD":51.5,"-2SD":53.5,"-1SD":55.6,"median":57.7,"+1SD":59.8,"+2SD":61.9,"+3SD":63.9}},{"sex":"女","metric":"身高","month":3,"values":{"-3SD":54.3,"-2SD":56.4,"-1SD":58.6,"median":60.8,"+1SD":62.9,"+2SD":65.1,"+3SD":67.2}},{"sex":"女","metric":"身高","month":4,"values":{"-3SD":56.6,"-2SD":58.8,"-1SD":61,"median":63.3,"+1SD":65.5,"+2SD":67.7,"+3SD":69.9}},{"sex":"女","metric":"身高","month":5,"values":{"-3SD":58.5,"-2SD":60.7,"-1SD":63,"median":65.3,"+1SD":67.6,"+2SD":69.9,"+3SD":72.2}},{"sex":"女","metric":"身高","month":6,"values":{"-3SD":60.1,"-2SD":62.4,"-1SD":64.7,"median":67.1,"+1SD":69.4,"+2SD":71.7,"+3SD":74.1}},{"sex":"女","metric":"身高","month":7,"values":{"-3SD":61.5,"-2SD":63.9,"-1SD":66.3,"median":68.7,"+1SD":71,"+2SD":73.4,"+3SD":75.8}},{"sex":"女","metric":"身高","month":8,"values":{"-3SD":62.8,"-2SD":65.3,"-1SD":67.7,"median":70.1,"+1SD":72.5,"+2SD":75,"+3SD":77.4}},{"sex":"女","metric":"身高","month":9,"values":{"-3SD":64.1,"-2SD":66.5,"-1SD":69,"median":71.5,"+1SD":73.9,"+2SD":76.4,"+3SD":78.9}},{"sex":"女","metric":"身高","month":10,"values":{"-3SD":65.3,"-2SD":67.8,"-1SD":70.3,"median":72.8,"+1SD":75.3,"+2SD":77.8,"+3SD":80.3}},{"sex":"女","metric":"身高","month":11,"values":{"-3SD":66.4,"-2SD":68.9,"-1SD":71.5,"median":74,"+1SD":76.6,"+2SD":79.1,"+3SD":81.7}},{"sex":"女","metric":"身高","month":12,"values":{"-3SD":67.5,"-2SD":70.1,"-1SD":72.6,"median":75.2,"+1SD":77.8,"+2SD":80.4,"+3SD":83}},{"sex":"女","metric":"身高","month":13,"values":{"-3SD":68.5,"-2SD":71.1,"-1SD":73.8,"median":76.4,"+1SD":79,"+2SD":81.7,"+3SD":84.3}},{"sex":"女","metric":"身高","month":14,"values":{"-3SD":69.5,"-2SD":72.2,"-1SD":74.9,"median":77.5,"+1SD":80.2,"+2SD":82.9,"+3SD":85.6}},{"sex":"女","metric":"身高","month":15,"values":{"-3SD":70.5,"-2SD":73.2,"-1SD":75.9,"median":78.6,"+1SD":81.4,"+2SD":84.1,"+3SD":86.8}},{"sex":"女","metric":"身高","month":16,"values":{"-3SD":71.5,"-2SD":74.2,"-1SD":77,"median":79.7,"+1SD":82.5,"+2SD":85.2,"+3SD":88}},{"sex":"女","metric":"身高","month":17,"values":{"-3SD":72.4,"-2SD":75.2,"-1SD":78,"median":80.8,"+1SD":83.6,"+2SD":86.4,"+3SD":89.2}},{"sex":"女","metric":"身高","month":18,"values":{"-3SD":73.3,"-2SD":76.2,"-1SD":79,"median":81.9,"+1SD":84.7,"+2SD":87.5,"+3SD":90.4}},{"sex":"女","metric":"身高","month":19,"values":{"-3SD":74.3,"-2SD":77.1,"-1SD":80,"median":82.9,"+1SD":85.8,"+2SD":88.6,"+3SD":91.5}},{"sex":"女","metric":"身高","month":20,"values":{"-3SD":75.1,"-2SD":78.1,"-1SD":81,"median":83.9,"+1SD":86.8,"+2SD":89.7,"+3SD":92.6}},{"sex":"女","metric":"身高","month":21,"values":{"-3SD":76,"-2SD":79,"-1SD":81.9,"median":84.9,"+1SD":87.8,"+2SD":90.8,"+3SD":93.7}},{"sex":"女","metric":"身高","month":22,"values":{"-3SD":76.9,"-2SD":79.9,"-1SD":82.8,"median":85.8,"+1SD":88.8,"+2SD":91.8,"+3SD":94.8}},{"sex":"女","metric":"身高","month":23,"values":{"-3SD":77.7,"-2SD":80.7,"-1SD":83.7,"median":86.8,"+1SD":89.8,"+2SD":92.8,"+3SD":95.9}},{"sex":"女","metric":"身高","month":24,"values":{"-3SD":77.8,"-2SD":80.8,"-1SD":83.9,"median":87,"+1SD":90.1,"+2SD":93.1,"+3SD":96.2}},{"sex":"女","metric":"身高","month":27,"values":{"-3SD":80,"-2SD":83.2,"-1SD":86.4,"median":89.5,"+1SD":92.7,"+2SD":95.9,"+3SD":99.1}},{"sex":"女","metric":"身高","month":30,"values":{"-3SD":82.1,"-2SD":85.3,"-1SD":88.6,"median":91.9,"+1SD":95.2,"+2SD":98.5,"+3SD":101.7}},{"sex":"女","metric":"身高","month":33,"values":{"-3SD":84,"-2SD":87.3,"-1SD":90.7,"median":94.1,"+1SD":97.5,"+2SD":100.9,"+3SD":104.2}},{"sex":"女","metric":"身高","month":36,"values":{"-3SD":85.8,"-2SD":89.3,"-1SD":92.7,"median":96.2,"+1SD":99.7,"+2SD":103.2,"+3SD":106.6}},{"sex":"女","metric":"身高","month":39,"values":{"-3SD":87.5,"-2SD":91.1,"-1SD":94.6,"median":98.2,"+1SD":101.8,"+2SD":105.3,"+3SD":108.9}},{"sex":"女","metric":"身高","month":42,"values":{"-3SD":89.1,"-2SD":92.8,"-1SD":96.4,"median":100.1,"+1SD":103.7,"+2SD":107.4,"+3SD":111}},{"sex":"女","metric":"身高","month":45,"values":{"-3SD":90.7,"-2SD":94.4,"-1SD":98.2,"median":101.9,"+1SD":105.6,"+2SD":109.4,"+3SD":113.1}},{"sex":"女","metric":"身高","month":48,"values":{"-3SD":92.2,"-2SD":96,"-1SD":99.8,"median":103.7,"+1SD":107.5,"+2SD":111.3,"+3SD":115.1}},{"sex":"女","metric":"身高","month":51,"values":{"-3SD":93.7,"-2SD":97.6,"-1SD":101.5,"median":105.4,"+1SD":109.3,"+2SD":113.2,"+3SD":117.2}},{"sex":"女","metric":"身高","month":54,"values":{"-3SD":95.2,"-2SD":99.2,"-1SD":103.2,"median":107.2,"+1SD":111.2,"+2SD":115.2,"+3SD":119.2}},{"sex":"女","metric":"身高","month":57,"values":{"-3SD":96.8,"-2SD":100.8,"-1SD":104.9,"median":109,"+1SD":113.1,"+2SD":117.2,"+3SD":121.2}},{"sex":"女","metric":"身高","month":60,"values":{"-3SD":98.3,"-2SD":102.5,"-1SD":106.6,"median":110.8,"+1SD":115,"+2SD":119.1,"+3SD":123.3}},{"sex":"女","metric":"身高","month":63,"values":{"-3SD":99.8,"-2SD":104.1,"-1SD":108.3,"median":112.6,"+1SD":116.8,"+2SD":121.1,"+3SD":125.3}},{"sex":"女","metric":"身高","month":66,"values":{"-3SD":101.2,"-2SD":105.6,"-1SD":109.9,"median":114.3,"+1SD":118.6,"+2SD":123,"+3SD":127.3}},{"sex":"女","metric":"身高","month":69,"values":{"-3SD":102.6,"-2SD":107.1,"-1SD":111.5,"median":115.9,"+1SD":120.4,"+2SD":124.8,"+3SD":129.2}},{"sex":"女","metric":"身高","month":72,"values":{"-3SD":104,"-2SD":108.5,"-1SD":113,"median":117.5,"+1SD":122,"+2SD":126.5,"+3SD":131}},{"sex":"女","metric":"身高","month":75,"values":{"-3SD":105.3,"-2SD":109.9,"-1SD":114.5,"median":119.1,"+1SD":123.7,"+2SD":128.2,"+3SD":132.8}},{"sex":"女","metric":"身高","month":78,"values":{"-3SD":106.6,"-2SD":111.3,"-1SD":115.9,"median":120.6,"+1SD":125.3,"+2SD":129.9,"+3SD":134.6}},{"sex":"女","metric":"身高","month":81,"values":{"-3SD":107.9,"-2SD":112.6,"-1SD":117.3,"median":122.1,"+1SD":126.8,"+2SD":131.6,"+3SD":136.3}},{"sex":"男","metric":"体重","month":0,"values":{"-3SD":2.4,"-2SD":2.7,"-1SD":3.1,"median":3.5,"+1SD":3.9,"+2SD":4.3,"+3SD":4.7}},{"sex":"男","metric":"体重","month":1,"values":{"-3SD":3.2,"-2SD":3.6,"-1SD":4.1,"median":4.6,"+1SD":5.1,"+2SD":5.6,"+3SD":6.2}},{"sex":"男","metric":"体重","month":2,"values":{"-3SD":4.1,"-2SD":4.6,"-1SD":5.2,"median":5.8,"+1SD":6.5,"+2SD":7.2,"+3SD":8}},{"sex":"男","metric":"体重","month":3,"values":{"-3SD":4.9,"-2SD":5.5,"-1SD":6.1,"median":6.8,"+1SD":7.6,"+2SD":8.4,"+3SD":9.3}},{"sex":"男","metric":"体重","month":4,"values":{"-3SD":5.4,"-2SD":6,"-1SD":6.7,"median":7.5,"+1SD":8.3,"+2SD":9.3,"+3SD":10.3}},{"sex":"男","metric":"体重","month":5,"values":{"-3SD":5.8,"-2SD":6.5,"-1SD":7.2,"median":8,"+1SD":8.9,"+2SD":9.9,"+3SD":11.1}},{"sex":"男","metric":"体重","month":6,"values":{"-3SD":6.1,"-2SD":6.8,"-1SD":7.6,"median":8.4,"+1SD":9.4,"+2SD":10.5,"+3SD":11.7}},{"sex":"男","metric":"体重","month":7,"values":{"-3SD":6.4,"-2SD":7.1,"-1SD":7.9,"median":8.8,"+1SD":9.8,"+2SD":10.9,"+3SD":12.1}},{"sex":"男","metric":"体重","month":8,"values":{"-3SD":6.7,"-2SD":7.4,"-1SD":8.2,"median":9.1,"+1SD":10.1,"+2SD":11.3,"+3SD":12.6}},{"sex":"男","metric":"体重","month":9,"values":{"-3SD":6.9,"-2SD":7.6,"-1SD":8.4,"median":9.4,"+1SD":10.4,"+2SD":11.6,"+3SD":12.9}},{"sex":"男","metric":"体重","month":10,"values":{"-3SD":7.1,"-2SD":7.8,"-1SD":8.7,"median":9.6,"+1SD":10.7,"+2SD":11.9,"+3SD":13.3}},{"sex":"男","metric":"体重","month":11,"values":{"-3SD":7.2,"-2SD":8,"-1SD":8.9,"median":9.8,"+1SD":10.9,"+2SD":12.2,"+3SD":13.6}},{"sex":"男","metric":"体重","month":12,"values":{"-3SD":7.4,"-2SD":8.2,"-1SD":9.1,"median":10.1,"+1SD":11.2,"+2SD":12.4,"+3SD":13.9}},{"sex":"男","metric":"体重","month":13,"values":{"-3SD":7.5,"-2SD":8.3,"-1SD":9.2,"median":10.3,"+1SD":11.4,"+2SD":12.7,"+3SD":14.1}},{"sex":"男","metric":"体重","month":14,"values":{"-3SD":7.7,"-2SD":8.5,"-1SD":9.4,"median":10.5,"+1SD":11.6,"+2SD":12.9,"+3SD":14.4}},{"sex":"男","metric":"体重","month":15,"values":{"-3SD":7.8,"-2SD":8.7,"-1SD":9.6,"median":10.7,"+1SD":11.8,"+2SD":13.2,"+3SD":14.7}},{"sex":"男","metric":"体重","month":16,"values":{"-3SD":8,"-2SD":8.8,"-1SD":9.8,"median":10.9,"+1SD":12.1,"+2SD":13.4,"+3SD":15}},{"sex":"男","metric":"体重","month":17,"values":{"-3SD":8.2,"-2SD":9,"-1SD":10,"median":11.1,"+1SD":12.3,"+2SD":13.7,"+3SD":15.3}},{"sex":"男","metric":"体重","month":18,"values":{"-3SD":8.3,"-2SD":9.2,"-1SD":10.2,"median":11.3,"+1SD":12.5,"+2SD":14,"+3SD":15.6}},{"sex":"男","metric":"体重","month":19,"values":{"-3SD":8.5,"-2SD":9.4,"-1SD":10.4,"median":11.5,"+1SD":12.8,"+2SD":14.2,"+3SD":15.9}},{"sex":"男","metric":"体重","month":20,"values":{"-3SD":8.6,"-2SD":9.5,"-1SD":10.6,"median":11.7,"+1SD":13,"+2SD":14.5,"+3SD":16.2}},{"sex":"男","metric":"体重","month":21,"values":{"-3SD":8.8,"-2SD":9.7,"-1SD":10.8,"median":11.9,"+1SD":13.3,"+2SD":14.8,"+3SD":16.5}},{"sex":"男","metric":"体重","month":22,"values":{"-3SD":9,"-2SD":9.9,"-1SD":11,"median":12.2,"+1SD":13.5,"+2SD":15,"+3SD":16.8}},{"sex":"男","metric":"体重","month":23,"values":{"-3SD":9.1,"-2SD":10.1,"-1SD":11.1,"median":12.4,"+1SD":13.7,"+2SD":15.3,"+3SD":17.1}},{"sex":"男","metric":"体重","month":24,"values":{"-3SD":9.3,"-2SD":10.2,"-1SD":11.3,"median":12.6,"+1SD":14,"+2SD":15.6,"+3SD":17.4}},{"sex":"男","metric":"体重","month":27,"values":{"-3SD":9.7,"-2SD":10.7,"-1SD":11.8,"median":13.1,"+1SD":14.6,"+2SD":16.3,"+3SD":18.2}},{"sex":"男","metric":"体重","month":30,"values":{"-3SD":10.1,"-2SD":11.1,"-1SD":12.3,"median":13.7,"+1SD":15.2,"+2SD":17,"+3SD":19}},{"sex":"男","metric":"体重","month":33,"values":{"-3SD":10.4,"-2SD":11.5,"-1SD":12.7,"median":14.2,"+1SD":15.8,"+2SD":17.6,"+3SD":19.8}},{"sex":"男","metric":"体重","month":36,"values":{"-3SD":10.8,"-2SD":11.9,"-1SD":13.2,"median":14.6,"+1SD":16.3,"+2SD":18.3,"+3SD":20.5}},{"sex":"男","metric":"体重","month":39,"values":{"-3SD":11.1,"-2SD":12.3,"-1SD":13.6,"median":15.2,"+1SD":16.9,"+2SD":19,"+3SD":21.3}},{"sex":"男","metric":"体重","month":42,"values":{"-3SD":11.5,"-2SD":12.7,"-1SD":14.1,"median":15.7,"+1SD":17.5,"+2SD":19.7,"+3SD":22.2}},{"sex":"男","metric":"体重","month":45,"values":{"-3SD":11.8,"-2SD":13.1,"-1SD":14.5,"median":16.2,"+1SD":18.1,"+2SD":20.4,"+3SD":23}},{"sex":"男","metric":"体重","month":48,"values":{"-3SD":12.2,"-2SD":13.5,"-1SD":15,"median":16.7,"+1SD":18.8,"+2SD":21.1,"+3SD":23.9}},{"sex":"男","metric":"体重","month":51,"values":{"-3SD":12.5,"-2SD":13.9,"-1SD":15.5,"median":17.3,"+1SD":19.4,"+2SD":21.9,"+3SD":24.9}},{"sex":"男","metric":"体重","month":54,"values":{"-3SD":12.8,"-2SD":14.3,"-1SD":15.9,"median":17.9,"+1SD":20.1,"+2SD":22.7,"+3SD":25.9}},{"sex":"男","metric":"体重","month":57,"values":{"-3SD":13.2,"-2SD":14.7,"-1SD":16.4,"median":18.4,"+1SD":20.8,"+2SD":23.6,"+3SD":27}},{"sex":"男","metric":"体重","month":60,"values":{"-3SD":13.6,"-2SD":15.1,"-1SD":16.9,"median":19.1,"+1SD":21.6,"+2SD":24.5,"+3SD":28.1}},{"sex":"男","metric":"体重","month":63,"values":{"-3SD":13.9,"-2SD":15.6,"-1SD":17.5,"median":19.7,"+1SD":22.3,"+2SD":25.5,"+3SD":29.3}},{"sex":"男","metric":"体重","month":66,"values":{"-3SD":14.3,"-2SD":16,"-1SD":18,"median":20.3,"+1SD":23.1,"+2SD":26.4,"+3SD":30.5}},{"sex":"男","metric":"体重","month":69,"values":{"-3SD":14.6,"-2SD":16.4,"-1SD":18.5,"median":21,"+1SD":23.9,"+2SD":27.4,"+3SD":31.7}},{"sex":"男","metric":"体重","month":72,"values":{"-3SD":14.9,"-2SD":16.8,"-1SD":19,"median":21.6,"+1SD":24.7,"+2SD":28.4,"+3SD":32.9}},{"sex":"男","metric":"体重","month":75,"values":{"-3SD":15.3,"-2SD":17.2,"-1SD":19.5,"median":22.2,"+1SD":25.5,"+2SD":29.4,"+3SD":34.1}},{"sex":"男","metric":"体重","month":78,"values":{"-3SD":15.5,"-2SD":17.6,"-1SD":20,"median":22.8,"+1SD":26.2,"+2SD":30.3,"+3SD":35.3}},{"sex":"男","metric":"体重","month":81,"values":{"-3SD":15.8,"-2SD":17.9,"-1SD":20.4,"median":23.4,"+1SD":26.9,"+2SD":31.2,"+3SD":36.4}},{"sex":"女","metric":"体重","month":0,"values":{"-3SD":2.3,"-2SD":2.6,"-1SD":3,"median":3.3,"+1SD":3.7,"+2SD":4.1,"+3SD":4.6}},{"sex":"女","metric":"体重","month":1,"values":{"-3SD":3,"-2SD":3.4,"-1SD":3.8,"median":4.3,"+1SD":4.8,"+2SD":5.3,"+3SD":5.9}},{"sex":"女","metric":"体重","month":2,"values":{"-3SD":3.8,"-2SD":4.3,"-1SD":4.8,"median":5.4,"+1SD":6,"+2SD":6.7,"+3SD":7.4}},{"sex":"女","metric":"体重","month":3,"values":{"-3SD":4.5,"-2SD":5,"-1SD":5.6,"median":6.2,"+1SD":6.9,"+2SD":7.7,"+3SD":8.6}},{"sex":"女","metric":"体重","month":4,"values":{"-3SD":5,"-2SD":5.5,"-1SD":6.2,"median":6.9,"+1SD":7.7,"+2SD":8.6,"+3SD":9.6}},{"sex":"女","metric":"体重","month":5,"values":{"-3SD":5.4,"-2SD":6,"-1SD":6.6,"median":7.4,"+1SD":8.2,"+2SD":9.2,"+3SD":10.3}},{"sex":"女","metric":"体重","month":6,"values":{"-3SD":5.7,"-2SD":6.3,"-1SD":7,"median":7.8,"+1SD":8.7,"+2SD":9.7,"+3SD":10.9}},{"sex":"女","metric":"体重","month":7,"values":{"-3SD":6,"-2SD":6.6,"-1SD":7.3,"median":8.1,"+1SD":9.1,"+2SD":10.2,"+3SD":11.5}},{"sex":"女","metric":"体重","month":8,"values":{"-3SD":6.2,"-2SD":6.9,"-1SD":7.6,"median":8.4,"+1SD":9.4,"+2SD":10.6,"+3SD":11.9}},{"sex":"女","metric":"体重","month":9,"values":{"-3SD":6.4,"-2SD":7.1,"-1SD":7.8,"median":8.7,"+1SD":9.7,"+2SD":10.9,"+3SD":12.3}},{"sex":"女","metric":"体重","month":10,"values":{"-3SD":6.6,"-2SD":7.3,"-1SD":8.1,"median":9,"+1SD":10,"+2SD":11.2,"+3SD":12.7}},{"sex":"女","metric":"体重","month":11,"values":{"-3SD":6.8,"-2SD":7.5,"-1SD":8.3,"median":9.2,"+1SD":10.3,"+2SD":11.5,"+3SD":13}},{"sex":"女","metric":"体重","month":12,"values":{"-3SD":6.9,"-2SD":7.7,"-1SD":8.5,"median":9.4,"+1SD":10.5,"+2SD":11.8,"+3SD":13.3}},{"sex":"女","metric":"体重","month":13,"values":{"-3SD":7.1,"-2SD":7.8,"-1SD":8.7,"median":9.6,"+1SD":10.7,"+2SD":12.1,"+3SD":13.6}},{"sex":"女","metric":"体重","month":14,"values":{"-3SD":7.3,"-2SD":8,"-1SD":8.8,"median":9.8,"+1SD":11,"+2SD":12.3,"+3SD":13.9}},{"sex":"女","metric":"体重","month":15,"values":{"-3SD":7.4,"-2SD":8.2,"-1SD":9,"median":10,"+1SD":11.2,"+2SD":12.6,"+3SD":14.2}},{"sex":"女","metric":"体重","month":16,"values":{"-3SD":7.6,"-2SD":8.3,"-1SD":9.2,"median":10.3,"+1SD":11.5,"+2SD":12.9,"+3SD":14.5}},{"sex":"女","metric":"体重","month":17,"values":{"-3SD":7.7,"-2SD":8.5,"-1SD":9.4,"median":10.5,"+1SD":11.7,"+2SD":13.1,"+3SD":14.9}},{"sex":"女","metric":"体重","month":18,"values":{"-3SD":7.9,"-2SD":8.7,"-1SD":9.6,"median":10.7,"+1SD":11.9,"+2SD":13.4,"+3SD":15.2}},{"sex":"女","metric":"体重","month":19,"values":{"-3SD":8.1,"-2SD":8.9,"-1SD":9.8,"median":10.9,"+1SD":12.2,"+2SD":13.7,"+3SD":15.5}},{"sex":"女","metric":"体重","month":20,"values":{"-3SD":8.2,"-2SD":9,"-1SD":10,"median":11.1,"+1SD":12.4,"+2SD":13.9,"+3SD":15.8}},{"sex":"女","metric":"体重","month":21,"values":{"-3SD":8.4,"-2SD":9.2,"-1SD":10.2,"median":11.3,"+1SD":12.6,"+2SD":14.2,"+3SD":16.1}},{"sex":"女","metric":"体重","month":22,"values":{"-3SD":8.5,"-2SD":9.4,"-1SD":10.4,"median":11.5,"+1SD":12.9,"+2SD":14.5,"+3SD":16.4}},{"sex":"女","metric":"体重","month":23,"values":{"-3SD":8.7,"-2SD":9.5,"-1SD":10.6,"median":11.7,"+1SD":13.1,"+2SD":14.8,"+3SD":16.7}},{"sex":"女","metric":"体重","month":24,"values":{"-3SD":8.8,"-2SD":9.7,"-1SD":10.7,"median":11.9,"+1SD":13.3,"+2SD":15,"+3SD":17}},{"sex":"女","metric":"体重","month":27,"values":{"-3SD":9.2,"-2SD":10.1,"-1SD":11.2,"median":12.5,"+1SD":14,"+2SD":15.8,"+3SD":17.9}},{"sex":"女","metric":"体重","month":30,"values":{"-3SD":9.6,"-2SD":10.6,"-1SD":11.7,"median":13,"+1SD":14.6,"+2SD":16.5,"+3SD":18.7}},{"sex":"女","metric":"体重","month":33,"values":{"-3SD":10,"-2SD":11,"-1SD":12.2,"median":13.6,"+1SD":15.2,"+2SD":17.2,"+3SD":19.6}},{"sex":"女","metric":"体重","month":36,"values":{"-3SD":10.3,"-2SD":11.4,"-1SD":12.6,"median":14.1,"+1SD":15.9,"+2SD":17.9,"+3SD":20.5}},{"sex":"女","metric":"体重","month":39,"values":{"-3SD":10.7,"-2SD":11.8,"-1SD":13.1,"median":14.7,"+1SD":16.5,"+2SD":18.7,"+3SD":21.3}},{"sex":"女","metric":"体重","month":42,"values":{"-3SD":11.1,"-2SD":12.2,"-1SD":13.6,"median":15.2,"+1SD":17.1,"+2SD":19.4,"+3SD":22.2}},{"sex":"女","metric":"体重","month":45,"values":{"-3SD":11.4,"-2SD":12.6,"-1SD":14,"median":15.7,"+1SD":17.7,"+2SD":20.1,"+3SD":23}},{"sex":"女","metric":"体重","month":48,"values":{"-3SD":11.7,"-2SD":13,"-1SD":14.5,"median":16.2,"+1SD":18.3,"+2SD":20.8,"+3SD":23.8}},{"sex":"女","metric":"体重","month":51,"values":{"-3SD":12,"-2SD":13.3,"-1SD":14.9,"median":16.7,"+1SD":18.9,"+2SD":21.5,"+3SD":24.6}},{"sex":"女","metric":"体重","month":54,"values":{"-3SD":12.3,"-2SD":13.7,"-1SD":15.3,"median":17.2,"+1SD":19.5,"+2SD":22.2,"+3SD":25.5}},{"sex":"女","metric":"体重","month":57,"values":{"-3SD":12.7,"-2SD":14.1,"-1SD":15.8,"median":17.8,"+1SD":20.2,"+2SD":23,"+3SD":26.4}},{"sex":"女","metric":"体重","month":60,"values":{"-3SD":13,"-2SD":14.5,"-1SD":16.3,"median":18.4,"+1SD":20.9,"+2SD":23.8,"+3SD":27.4}},{"sex":"女","metric":"体重","month":63,"values":{"-3SD":13.3,"-2SD":14.9,"-1SD":16.8,"median":19,"+1SD":21.6,"+2SD":24.7,"+3SD":28.4}},{"sex":"女","metric":"体重","month":66,"values":{"-3SD":13.7,"-2SD":15.3,"-1SD":17.3,"median":19.6,"+1SD":22.3,"+2SD":25.5,"+3SD":29.5}},{"sex":"女","metric":"体重","month":69,"values":{"-3SD":14,"-2SD":15.7,"-1SD":17.8,"median":20.2,"+1SD":23,"+2SD":26.4,"+3SD":30.5}},{"sex":"女","metric":"体重","month":72,"values":{"-3SD":14.3,"-2SD":16.1,"-1SD":18.2,"median":20.7,"+1SD":23.7,"+2SD":27.3,"+3SD":31.5}},{"sex":"女","metric":"体重","month":75,"values":{"-3SD":14.5,"-2SD":16.4,"-1SD":18.7,"median":21.3,"+1SD":24.4,"+2SD":28.1,"+3SD":32.6}},{"sex":"女","metric":"体重","month":78,"values":{"-3SD":14.8,"-2SD":16.8,"-1SD":19.1,"median":21.8,"+1SD":25.1,"+2SD":28.9,"+3SD":33.6}},{"sex":"女","metric":"体重","month":81,"values":{"-3SD":15,"-2SD":17.1,"-1SD":19.5,"median":22.4,"+1SD":25.8,"+2SD":29.8,"+3SD":34.6}}];
const SD_KEYS = ["-3SD", "-2SD", "-1SD", "median", "+1SD", "+2SD", "+3SD"];

const form = document.getElementById("growthForm");
const sexInput = document.getElementById("sexInput");
const ageModeInput = document.getElementById("ageModeInput");
const birthDateInput = document.getElementById("birthDateInput");
const measureDateInput = document.getElementById("measureDateInput");
const manualMeasureDateInput = document.getElementById("manualMeasureDateInput");
const manualYearsInput = document.getElementById("manualYearsInput");
const manualMonthsInput = document.getElementById("manualMonthsInput");
const heightInput = document.getElementById("heightInput");
const weightInput = document.getElementById("weightInput");
const ageHint = document.getElementById("ageHint");
const historyRows = document.getElementById("historyRows");
const addHistoryButton = document.getElementById("addHistoryButton");
const resetButton = document.getElementById("resetButton");
const printButton = document.getElementById("printButton");
const summaryCard = document.getElementById("summaryCard");
const heightCard = document.getElementById("heightCard");
const weightCard = document.getElementById("weightCard");
const bmiCard = document.getElementById("bmiCard");
const trendCard = document.getElementById("trendCard");
const referenceTable = document.getElementById("referenceTable");
const copyReportButton = document.getElementById("copyReportButton");
const exportCsvButton = document.getElementById("exportCsvButton");
const exportJsonButton = document.getElementById("exportJsonButton");
const importJsonInput = document.getElementById("importJsonInput");

let lastResult = null;

function today() {
  return new Date().toISOString().slice(0, 10);
}

function addMonths(date, months) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function diffMonths(start, end) {
  const a = new Date(start);
  const b = new Date(end);
  let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  const anchor = addMonths(a, months);
  const nextAnchor = addMonths(a, months + 1);
  const span = nextAnchor - anchor;
  const extra = span ? (b - anchor) / span : 0;
  return months + extra;
}

function formatAge(months) {
  const rounded = Math.round(months);
  const years = Math.floor(rounded / 12);
  const remain = rounded % 12;
  if (years === 0) return `${remain}月`;
  return remain ? `${years}岁${remain}月` : `${years}岁`;
}

function getCurrentMonthAge() {
  if (ageModeInput.value === "dates") {
    if (!birthDateInput.value || !measureDateInput.value) throw new Error("请填写出生日期和测量日期。");
    const months = diffMonths(birthDateInput.value, measureDateInput.value);
    if (months < 0) throw new Error("测量日期不能早于出生日期。");
    return months;
  }
  const years = Number(manualYearsInput.value || 0);
  const months = Number(manualMonthsInput.value || 0);
  return years * 12 + months;
}

function validateInputs(monthAge, height, weight) {
  if (monthAge < 0 || monthAge > 83.99) throw new Error("本工具目前适用于 7 岁以下儿童。");
  if (!Number.isFinite(height) || height < 30 || height > 150) throw new Error("请确认身高/身长单位为 cm，且数值合理。");
  if (!Number.isFinite(weight) || weight < 1 || weight > 60) throw new Error("请确认体重单位为 kg，且数值合理。");
}

function getRows(sex, metric) {
  return REFERENCE_DATA.filter((row) => row.sex === sex && row.metric === metric).sort((a, b) => a.month - b.month);
}

function interpolateReference(sex, metric, monthAge) {
  const rows = getRows(sex, metric);
  if (monthAge <= rows[0].month) return { month: monthAge, lower: rows[0], upper: rows[0], ratio: 0, values: { ...rows[0].values } };
  if (monthAge >= rows[rows.length - 1].month) {
    const last = rows[rows.length - 1];
    return { month: monthAge, lower: last, upper: last, ratio: 0, values: { ...last.values } };
  }
  let lower = rows[0];
  let upper = rows[1];
  for (let index = 1; index < rows.length; index += 1) {
    if (rows[index].month >= monthAge) {
      lower = rows[index - 1];
      upper = rows[index];
      break;
    }
  }
  const ratio = upper.month === lower.month ? 0 : (monthAge - lower.month) / (upper.month - lower.month);
  const values = {};
  for (const key of SD_KEYS) {
    values[key] = lower.values[key] + (upper.values[key] - lower.values[key]) * ratio;
  }
  return { month: monthAge, lower, upper, ratio, values };
}

function classifyValue(value, ref, metric) {
  const v = ref.values;
  let band = "";
  let level = "";
  let tone = "good";
  let message = "";
  if (value < v["-2SD"]) {
    band = value < v["-3SD"] ? "< -3SD" : "-3SD 至 -2SD";
    level = metric === "身高" ? "偏矮，需要关注" : "偏低，需要关注";
    tone = "risk";
  } else if (value < v["-1SD"]) {
    band = "-2SD 至 -1SD";
    level = "中下";
    tone = "watch";
  } else if (value < v["+1SD"]) {
    band = "-1SD 至 +1SD";
    level = metric === "身高" ? "多数同龄儿童范围" : "正常范围";
    tone = "good";
  } else if (value < v["+2SD"]) {
    band = "+1SD 至 +2SD";
    level = "中上";
    tone = "watch";
  } else {
    band = value >= v["+3SD"] ? "≥ +3SD" : "+2SD 至 +3SD";
    level = metric === "身高" ? "偏高，需要结合情况" : "偏高，需要关注";
    tone = "risk";
  }

  if (metric === "身高") {
    if (value < v["-2SD"]) message = "当前身高低于 -2SD，建议结合出生史、遗传身高、营养、慢性疾病和近期生长速度进一步评估。";
    else if (value < v["-1SD"]) message = "当前身高处于中下水平，建议 3-6 个月后复测，观察增长速度。";
    else if (value < v["+1SD"]) message = "当前身高处于多数同龄儿童范围，建议继续规律监测。";
    else if (value < v["+2SD"]) message = "当前身高处于中上水平，通常可继续观察。";
    else message = "当前身高偏高。若伴随近期增长过快或性发育提前，建议进一步评估。";
  } else {
    if (value < v["-2SD"]) message = "当前体重偏低，建议结合喂养、消化吸收和慢性疾病情况综合评估。";
    else if (value < v["-1SD"]) message = "当前体重处于中下水平，建议结合身高和近期体重增长综合判断。";
    else if (value < v["+1SD"]) message = "当前体重处于正常范围。";
    else if (value < v["+2SD"]) message = "当前体重处于中上水平，建议结合 BMI、饮食和运动情况观察。";
    else message = "当前体重偏高，建议结合身高、BMI、饮食运动和儿童保健评估。";
  }

  return {
    band,
    level,
    tone,
    message,
    medianDiff: value - v.median,
    dot: sdDotPosition(value, v),
  };
}

function sdDotPosition(value, values) {
  const points = SD_KEYS.map((key) => values[key]);
  if (value <= points[0]) return 0;
  if (value >= points[6]) return 100;
  for (let i = 1; i < points.length; i += 1) {
    if (value <= points[i]) {
      return ((i - 1) + (value - points[i - 1]) / (points[i] - points[i - 1])) / 6 * 100;
    }
  }
  return 50;
}

function sdScorePosition(value, values) {
  const points = SD_KEYS.map((key) => values[key]);
  if (value <= points[0]) {
    const span = points[1] - points[0] || 1;
    return -3 - (points[0] - value) / span;
  }
  if (value >= points[6]) {
    const span = points[6] - points[5] || 1;
    return 3 + (value - points[6]) / span;
  }
  for (let i = 1; i < points.length; i += 1) {
    if (value <= points[i]) {
      const lowerScore = i - 4;
      const span = points[i] - points[i - 1] || 1;
      return lowerScore + (value - points[i - 1]) / span;
    }
  }
  return 0;
}

function monthAgeForRecord(record, currentRecord, currentMonthAge, birthDate) {
  if (birthDate && record.date) return diffMonths(birthDate, record.date);
  if (currentRecord.date && record.date && Number.isFinite(currentMonthAge)) {
    return currentMonthAge - diffMonths(record.date, currentRecord.date);
  }
  return null;
}

function describeRatio(ratio) {
  if (ratio === null || !Number.isFinite(ratio)) return "-";
  return `${formatNumber(ratio * 100, 0)}%`;
}

function formatNumber(value, digits = 1) {
  return Number(value).toFixed(digits);
}

function toneClass(tone) {
  return tone === "risk" ? "status-risk" : tone === "watch" ? "status-watch" : "status-good";
}

function renderSdBar(dot) {
  return `
    <div class="sd-bar">
      <div class="sd-dot" style="left: ${Math.max(0, Math.min(100, dot))}%"></div>
      <div class="sd-track"><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <div class="sd-labels"><span>-3SD</span><span>-2SD</span><span>-1SD</span><span>中位数</span><span>+1SD</span><span>+2SD</span><span>+3SD</span></div>
    </div>
  `;
}

function renderMetricCard(card, title, value, unit, ref, result) {
  card.className = "result-card";
  card.innerHTML = `
    <h2>${title}</h2>
    <span class="status-label ${toneClass(result.tone)}">${result.level}</span>
    <div class="metric-line"><span>当前数值</span><strong>${formatNumber(value)} ${unit}</strong></div>
    <div class="metric-line"><span>标准差区间</span><strong>${result.band}</strong></div>
    <div class="metric-line"><span>同龄中位数</span><strong>${formatNumber(ref.values.median)} ${unit}</strong></div>
    <div class="metric-line"><span>与中位数差值</span><strong>${result.medianDiff >= 0 ? "+" : ""}${formatNumber(result.medianDiff)} ${unit}</strong></div>
    ${renderSdBar(result.dot)}
    <p class="soft-note" style="margin-top:14px">${result.message}</p>
  `;
}

function getHistoryRecords() {
  return Array.from(historyRows.querySelectorAll(".history-row")).map((row) => ({
    date: row.querySelector(".history-date").value,
    height: Number(row.querySelector(".history-height").value),
    weight: Number(row.querySelector(".history-weight").value),
  })).filter((record) => record.date && Number.isFinite(record.height) && record.height > 0);
}

function addHistoryRow(record = {}) {
  const row = document.createElement("div");
  row.className = "history-row";
  row.innerHTML = `
    <label class="field"><span>测量日期</span><input class="history-date" type="date" value="${record.date || ""}" /></label>
    <label class="field"><span>身高 cm</span><input class="history-height" type="number" min="30" max="150" step="0.1" value="${record.height || ""}" /></label>
    <label class="field"><span>体重 kg</span><input class="history-weight" type="number" min="1" max="60" step="0.1" value="${record.weight || ""}" /></label>
    <button class="ghost-button delete-row-button" type="button" title="删除">×</button>
  `;
  row.querySelector(".delete-row-button").addEventListener("click", () => row.remove());
  historyRows.appendChild(row);
}

function renderBmiCard(height, weight) {
  const bmi = weight / Math.pow(height / 100, 2);
  bmiCard.className = "result-card";
  bmiCard.innerHTML = `
    <h2>BMI</h2>
    <span class="status-label status-good">${formatNumber(bmi, 1)}</span>
    <p class="soft-note" style="margin-top:14px">儿童 BMI 需要结合年龄别 BMI 标准进一步判断。本工具当前以年龄别身高、年龄别体重标准差为主要参考。</p>
    <div class="metric-line"><span>计算公式</span><strong>kg / m²</strong></div>
  `;
  return bmi;
}

function renderTrendCard(records, currentRecord, context) {
  const all = [...records, currentRecord]
    .map((record) => ({
      ...record,
      monthAge: monthAgeForRecord(record, currentRecord, context.currentMonthAge, context.birthDate),
    }))
    .sort((a, b) => new Date(a.date || today()) - new Date(b.date || today()));
  trendCard.className = "result-card";
  if (all.length < 2 || !all[all.length - 1].date || !all[all.length - 2].date) {
    trendCard.innerHTML = `
      <h2>趋势与速度评价</h2>
      <span class="status-label status-watch">建议复测</span>
      <p class="soft-note" style="margin-top:14px">尚未填写有效历史测量，暂不能准确计算生长速度。根据当前水平可给出风险提示，建议 3-6 个月后复测。</p>
    `;
    return null;
  }

  const latest = all[all.length - 1];
  const previous = all[all.length - 2];
  const months = diffMonths(previous.date, latest.date);
  const heightDelta = latest.height - previous.height;
  const weightDelta = Number.isFinite(latest.weight) && Number.isFinite(previous.weight) ? latest.weight - previous.weight : null;
  const annualHeight = months > 0 ? heightDelta / months * 12 : null;
  const totalMonths = diffMonths(all[0].date, latest.date);
  const totalAnnualHeight = totalMonths > 0 ? (latest.height - all[0].height) / totalMonths * 12 : null;
  const canCompareCurve = Number.isFinite(previous.monthAge) && Number.isFinite(latest.monthAge);
  const previousHeightRef = canCompareCurve ? interpolateReference(context.sex, "身高", previous.monthAge) : null;
  const latestHeightRef = canCompareCurve ? interpolateReference(context.sex, "身高", latest.monthAge) : null;
  const expectedHeightDelta = previousHeightRef && latestHeightRef ? latestHeightRef.values.median - previousHeightRef.values.median : null;
  const heightRatio = expectedHeightDelta && expectedHeightDelta > 0 ? heightDelta / expectedHeightDelta : null;
  const heightSdsDelta = previousHeightRef && latestHeightRef
    ? sdScorePosition(latest.height, latestHeightRef.values) - sdScorePosition(previous.height, previousHeightRef.values)
    : null;
  let weightSdsDelta = null;
  if (canCompareCurve && weightDelta !== null) {
    const previousWeightRef = interpolateReference(context.sex, "体重", previous.monthAge);
    const latestWeightRef = interpolateReference(context.sex, "体重", latest.monthAge);
    weightSdsDelta = sdScorePosition(latest.weight, latestWeightRef.values) - sdScorePosition(previous.weight, previousWeightRef.values);
  }
  let tone = "good";
  let label = "沿曲线稳定";
  let message = "最近两次测量未见明显跨越标准差通道，建议继续按同一测量方法规律随访。";
  if (months <= 0) {
    tone = "watch";
    label = "日期需核对";
    message = "历史测量日期应早于本次测量日期，请核对后重新评估。";
  } else if (months < 3) {
    tone = "watch";
    label = "间隔较短，谨慎解读";
    message = "最近两次测量间隔不足 3 个月，1 cm 左右的差异可能受姿势、时间和工具影响。本工具不据此判定快慢，建议间隔 3-6 个月复测后再看曲线通道变化。";
  } else if (!canCompareCurve || heightSdsDelta === null) {
    tone = "watch";
    label = "趋势信息不足";
    message = "趋势判定需要每次测量日期和年龄信息。请填写出生日期，或在手动年龄模式下同时填写本次测量日期。";
  } else if (heightSdsDelta <= -1 || (heightRatio !== null && heightRatio < 0.25)) {
    tone = "risk";
    label = "明显增长偏慢";
    message = "最近阶段身高 SDS 下降明显，或实际增长明显低于同年龄同性别标准中位增长量。建议先复核测量，再结合儿保或儿童内分泌门诊评估。";
  } else if (heightSdsDelta <= -0.5 || (heightRatio !== null && heightRatio < 0.5)) {
    tone = "watch";
    label = "增长偏慢";
    message = "最近阶段身高曲线有下移趋势，建议 3 个月左右复测，并结合营养、睡眠、慢性疾病和家族身高综合判断。";
  } else if (heightSdsDelta >= 1 && heightRatio !== null && heightRatio > 2) {
    tone = "watch";
    label = "明显增长较快";
    message = "最近阶段身高 SDS 上升明显且实际增长超过标准中位增长较多。如伴随性发育提前或其他症状，建议进一步评估。";
  } else if (heightSdsDelta >= 0.5 && heightRatio !== null && heightRatio > 1.5) {
    tone = "watch";
    label = "增长较快";
    message = "最近阶段身高曲线有上移趋势。多数情况下可继续随访；如短期持续上移或伴随性发育提前，建议进一步评估。";
  }

  trendCard.innerHTML = `
    <h2>趋势与速度评价</h2>
    <span class="status-label ${toneClass(tone)}">${label}</span>
    <div class="metric-line"><span>最近两次间隔</span><strong>${formatNumber(months, 1)} 月</strong></div>
    <div class="metric-line"><span>身高增长</span><strong>${heightDelta >= 0 ? "+" : ""}${formatNumber(heightDelta)} cm</strong></div>
    <div class="metric-line"><span>标准中位增长</span><strong>${expectedHeightDelta === null ? "-" : formatNumber(expectedHeightDelta)} cm</strong></div>
    <div class="metric-line"><span>达到标准中位比例</span><strong>${describeRatio(heightRatio)}</strong></div>
    <div class="metric-line"><span>身高 SDS 变化</span><strong>${heightSdsDelta === null ? "-" : `${heightSdsDelta >= 0 ? "+" : ""}${formatNumber(heightSdsDelta, 2)}`}</strong></div>
    <div class="metric-line"><span>年化速度</span><strong>${annualHeight === null ? "-" : formatNumber(annualHeight, 1)} cm/年</strong></div>
    <div class="metric-line"><span>全程平均速度</span><strong>${totalAnnualHeight === null ? "-" : formatNumber(totalAnnualHeight, 1)} cm/年</strong></div>
    ${weightDelta === null ? "" : `<div class="metric-line"><span>体重变化</span><strong>${weightDelta >= 0 ? "+" : ""}${formatNumber(weightDelta)} kg</strong></div>`}
    ${weightSdsDelta === null ? "" : `<div class="metric-line"><span>体重 SDS 变化</span><strong>${weightSdsDelta >= 0 ? "+" : ""}${formatNumber(weightSdsDelta, 2)}</strong></div>`}
    <p class="soft-note" style="margin-top:14px">${message}</p>
  `;
  return { months, heightDelta, annualHeight, totalAnnualHeight, expectedHeightDelta, heightRatio, heightSdsDelta, weightDelta, weightSdsDelta, label };
}

function renderReferenceTable(heightRef, weightRef) {
  const header = SD_KEYS.map((key) => `<th>${key === "median" ? "中位数" : key}</th>`).join("");
  const row = (name, ref, unit) => `
    <tr>
      <td>${name}</td>
      ${SD_KEYS.map((key) => `<td>${formatNumber(ref.values[key])} ${unit}</td>`).join("")}
    </tr>
  `;
  referenceTable.className = "reference-table";
  referenceTable.innerHTML = `
    <table>
      <thead><tr><th>指标</th>${header}</tr></thead>
      <tbody>
        ${row("身高", heightRef, "cm")}
        ${row("体重", weightRef, "kg")}
      </tbody>
    </table>
    <p class="soft-note" style="margin-top:10px">采用线性插值计算当前月龄对应标准值。</p>
  `;
}

function buildReport(result) {
  return [
    "儿童生长发育评估结果",
    `性别：${result.sex}童`,
    `年龄：${result.ageLabel}`,
    `身高：${formatNumber(result.height)} cm，${result.heightResult.level}，位于 ${result.heightResult.band}`,
    `体重：${formatNumber(result.weight)} kg，${result.weightResult.level}，位于 ${result.weightResult.band}`,
    `BMI：${formatNumber(result.bmi, 1)}`,
    result.trend
      ? `趋势提示：${result.trend.label}；身高SDS变化：${result.trend.heightSdsDelta === null ? "-" : formatNumber(result.trend.heightSdsDelta, 2)}；最近年化身高速度：${formatNumber(result.trend.annualHeight, 1)} cm/年`
      : "趋势：仅输入一次有效测量，建议 3-6 个月后复测。",
    `提示：${result.summary}`,
    "参考：WS/T 423-2022《7岁以下儿童生长标准》",
  ].join("\n");
}

function evaluate(event) {
  event?.preventDefault();
  try {
    const sex = sexInput.value;
    const monthAge = getCurrentMonthAge();
    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);
    validateInputs(monthAge, height, weight);

    const heightRef = interpolateReference(sex, "身高", monthAge);
    const weightRef = interpolateReference(sex, "体重", monthAge);
    const heightResult = classifyValue(height, heightRef, "身高");
    const weightResult = classifyValue(weight, weightRef, "体重");
    const bmi = renderBmiCard(height, weight);
    renderMetricCard(heightCard, "身高评价", height, "cm", heightRef, heightResult);
    renderMetricCard(weightCard, "体重评价", weight, "kg", weightRef, weightResult);

    const currentDate = ageModeInput.value === "dates" ? measureDateInput.value : manualMeasureDateInput.value;
    const trend = renderTrendCard(getHistoryRecords(), { date: currentDate, height, weight }, {
      sex,
      currentMonthAge: monthAge,
      birthDate: ageModeInput.value === "dates" ? birthDateInput.value : "",
    });

    const summaryTone = heightResult.tone === "risk" || weightResult.tone === "risk" ? "risk" : heightResult.tone === "watch" || weightResult.tone === "watch" ? "watch" : "good";
    const summary = `${heightResult.message} ${weightResult.message}`;
    summaryCard.className = `summary-card`;
    summaryCard.innerHTML = `
      <h2>当前发育评价：${summaryTone === "good" ? "总体平稳" : summaryTone === "watch" ? "建议观察" : "需要关注"}</h2>
      <p>当前年龄约 ${formatAge(monthAge)}。身高：${heightResult.level}；体重：${weightResult.level}。</p>
      <p>${summary}</p>
    `;
    renderReferenceTable(heightRef, weightRef);

    lastResult = { sex, monthAge, ageLabel: formatAge(monthAge), height, weight, bmi, heightResult, weightResult, trend, summary, records: getHistoryRecords() };
    copyReportButton.disabled = false;
    exportCsvButton.disabled = false;
    exportJsonButton.disabled = false;
    saveLocalState();
  } catch (error) {
    summaryCard.className = "summary-card";
    summaryCard.innerHTML = `<h2>请检查输入</h2><p>${error.message}</p>`;
  }
}

function saveLocalState() {
  const state = {
    sex: sexInput.value,
    ageMode: ageModeInput.value,
    birthDate: birthDateInput.value,
    measureDate: measureDateInput.value,
    manualMeasureDate: manualMeasureDateInput.value,
    manualYears: manualYearsInput.value,
    manualMonths: manualMonthsInput.value,
    height: heightInput.value,
    weight: weightInput.value,
    history: getHistoryRecords(),
  };
  localStorage.setItem("growthToolState", JSON.stringify(state));
}

function restoreLocalState() {
  const raw = localStorage.getItem("growthToolState");
  if (!raw) return;
  try {
    const state = JSON.parse(raw);
    sexInput.value = state.sex || "男";
    ageModeInput.value = state.ageMode || "dates";
    birthDateInput.value = state.birthDate || "";
    measureDateInput.value = state.measureDate || today();
    manualMeasureDateInput.value = state.manualMeasureDate || today();
    manualYearsInput.value = state.manualYears || "3";
    manualMonthsInput.value = state.manualMonths || "0";
    heightInput.value = state.height || "";
    weightInput.value = state.weight || "";
    historyRows.innerHTML = "";
    (state.history || []).forEach(addHistoryRow);
  } catch {
    localStorage.removeItem("growthToolState");
  }
}

function updateAgeMode() {
  document.querySelectorAll(".date-age-field").forEach((element) => element.classList.toggle("hidden", ageModeInput.value !== "dates"));
  document.querySelectorAll(".manual-age-field").forEach((element) => element.classList.toggle("hidden", ageModeInput.value !== "manual"));
}

function exportCsv() {
  if (!lastResult) return;
  const rows = [
    ["类型", "日期", "年龄", "身高cm", "体重kg", "BMI", "身高评价", "体重评价"],
    ["本次", ageModeInput.value === "dates" ? measureDateInput.value : manualMeasureDateInput.value, lastResult.ageLabel, lastResult.height, lastResult.weight, formatNumber(lastResult.bmi, 1), lastResult.heightResult.level, lastResult.weightResult.level],
    ...lastResult.records.map((record) => ["历史", record.date, "", record.height, record.weight || "", "", "", ""]),
  ];
  const csv = rows.map((row) => row.map((cell) => {
    const text = String(cell ?? "");
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }).join(",")).join("\n");
  downloadBlob("\uFEFF" + csv, "儿童生长发育评估记录.csv", "text/csv;charset=utf-8");
}

function exportJson() {
  if (!lastResult) return;
  downloadBlob(JSON.stringify(lastResult, null, 2), "儿童生长发育评估记录.json", "application/json;charset=utf-8");
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function importJson(file) {
  const text = await file.text();
  const data = JSON.parse(text);
  historyRows.innerHTML = "";
  (data.records || []).forEach(addHistoryRow);
  if (data.sex) sexInput.value = data.sex;
  if (data.height) heightInput.value = data.height;
  if (data.weight) weightInput.value = data.weight;
  saveLocalState();
}

function resetAll() {
  form.reset();
  historyRows.innerHTML = "";
  addHistoryRow();
  measureDateInput.value = today();
  manualMeasureDateInput.value = today();
  lastResult = null;
  localStorage.removeItem("growthToolState");
  updateAgeMode();
  summaryCard.className = "summary-card empty";
  summaryCard.innerHTML = "<h2>等待评估</h2><p>填写本次测量后，结果会显示在这里。</p>";
  for (const card of [heightCard, weightCard, bmiCard, trendCard]) {
    card.className = "result-card empty";
    card.textContent = "等待结果";
  }
  referenceTable.className = "reference-table empty";
  referenceTable.textContent = "完成评估后显示。";
  copyReportButton.disabled = true;
  exportCsvButton.disabled = true;
  exportJsonButton.disabled = true;
}

ageModeInput.addEventListener("change", updateAgeMode);
form.addEventListener("submit", evaluate);
addHistoryButton.addEventListener("click", () => addHistoryRow());
resetButton.addEventListener("click", resetAll);
printButton.addEventListener("click", () => window.print());
copyReportButton.addEventListener("click", async () => {
  if (!lastResult) return;
  await navigator.clipboard.writeText(buildReport(lastResult));
  copyReportButton.textContent = "已复制";
  setTimeout(() => { copyReportButton.textContent = "复制报告"; }, 1200);
});
exportCsvButton.addEventListener("click", exportCsv);
exportJsonButton.addEventListener("click", exportJson);
importJsonInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) importJson(file).catch((error) => alert(error.message));
});
document.querySelectorAll("input, select").forEach((input) => input.addEventListener("change", saveLocalState));

measureDateInput.value = today();
manualMeasureDateInput.value = today();
restoreLocalState();
if (!historyRows.children.length) addHistoryRow();
updateAgeMode();
for (const card of [heightCard, weightCard, bmiCard, trendCard]) {
  card.className = "result-card empty";
  card.textContent = "等待结果";
}
