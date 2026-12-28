<?php

	// Dados ficticios do jheatmap. Tudo e' calculado a partir do relogio e do numero da
	// celula: o servidor nao guarda nada e duas leituras do mesmo segundo sao iguais.

	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$count = isset($_REQUEST['count']) ? min(2000, max(1, (int)$_REQUEST['count'])) : 576;
	$now = time();

	// numero de 0 a 1, sempre o mesmo para a mesma chave
	function hm_dice($key){ return (crc32($key) % 10007) / 10007; }

	// o "servidor" trabalha 32 segundos e descansa 8
	function hm_busy($sec){ return ($sec % 40) < 32; }

	// consultas por segundo de uma celula: poucas celulas concentram o trabalho
	function hm_rate($i, $sec){
		if(!hm_busy($sec)) return 0;
		$fame = pow(hm_dice('f'.$i), 5) * 14 + 0.4;
		return (int)floor($fame * (0.3 + 1.4 * hm_dice($i.'-'.$sec)) + hm_dice('x'.$i.$sec) * 0.6);
	}

	// categoria, intensidade (com esquecimento de 15% por segundo) e atividade
	function hm_cells($count, $now){
		$ret = array('kind' => array(), 'value' => array(), 'rate' => array());
		for($i=0; $i < $count; $i++){
			$dice = hm_dice('k'.$i);
			$value = 0;
			for($s=11; $s >= 0; $s--) $value = $value * 0.85 + hm_rate($i, $now - $s);
			$ret['kind'][] = ($dice < 0.88 ? 0 : ($dice < 0.92 ? 1 : 2));
			$ret['value'][] = round($value, 1);
			$ret['rate'][] = hm_rate($i, $now);
		}
		return $ret;
	}

	// ritmo de geracao e de leitura em um segundo qualquer
	function hm_decode($sec){ return hm_busy($sec) ? round(236 + sin($sec / 2.3) * 14 + hm_dice('d'.$sec) * 26, 1) : 0; }
	function hm_prefill($sec){ return ($sec % 40) < 3 ? round(7200 + hm_dice('p'.$sec) * 1900) : 0; }

	switch($console){

		// painel completo: medidas, historico de 60 segundos e mapa
		case 'panel':
			$reply = hm_cells($count, $now);
			$start = $now - ($now % 40);
			$reply = array(
				'busy' => hm_busy($now),
				'decode' => hm_busy($now) ? hm_decode($now) : hm_decode($start + 31),
				'prefill' => hm_prefill($start),
				'decode_history' => array(), 'prefill_history' => array(),
				'shares' => array(0 => 92.4, 1 => 3.1, 2 => 4.5),
				'map' => $reply
			);
			for($s=59; $s >= 0; $s--){
				$reply['decode_history'][] = hm_decode($now - $s);
				$reply['prefill_history'][] = hm_prefill($now - $s);
			}
			break;

		// somente o mapa
		default:
			$reply = hm_cells($count, $now);
	}

	// json_encode mantem as listas como [..]; com ujson_encode elas viram {"0":..} e tambem funcionam
	echo json_encode($reply);

?>
