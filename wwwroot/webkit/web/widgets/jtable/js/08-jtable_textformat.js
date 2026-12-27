

/* recebe um valor e formata-o para exibicao */
function jtable_textformat(_txt, _type){
	var _r = _txt;
	switch(_type){
		// converter para hh:mm:ss
		case 'stime':
			_r = time.sec2time(_r);
			break;
		// converter para hora extenso
		case 'stimetext':
			_r = time.sec2timetext(_r);
			break;
		// converter para data/hora
		case 'timestamp':
		case 'ts':
			var _x = time.fromunixtime(_r);
			return(_x.brdatetime);
			break;
		case 'ts_brdate':
			var _x = time.fromunixtime(_r);
			return(_x.brdate);
			break;
		case 'ts_brdatetime':
			var _x = time.fromunixtime(_r);
			return(_x.brdatetime);
			break;
		case 'ts_unixdate':
			var _x = time.fromunixtime(_r);
			return(_x.unixdate);
			break;
		case 'ts_unixdatetime':
			var _x = time.fromunixtime(_r);
			return(_x.unixdatetime);
			break;
                case 'br_money':
                       return stdlib.number_format(_r, 2, ',', '.');
                       break;                        
	}
	return(_r);
}