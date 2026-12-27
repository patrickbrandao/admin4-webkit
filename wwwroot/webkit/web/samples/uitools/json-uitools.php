<?php

	// Respostas SIMULADAS das ferramentas.
	// Nada aqui executa comando nem acessa a rede: os dados sao inventados.

	header('Content-Type: application/json');
	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();

	switch($console){

		// teste de resposta: pacotes maiores demoram mais
		case 'ping':
			$size = isset($_REQUEST['pktsize']) ? min(16000, max(48, (int)$_REQUEST['pktsize'])) : 64;
			$lost = (rand(1, 25) == 1 ? 1 : 0);
			$reply = array('us' => $lost ? 0 : rand(7000, 14000) + $size * 2, 'lost' => $lost);
			break;

		// varredura de portas, no formato 22,80,8000-8010
		case 'portscan':
			usleep(1200000);
			$text = isset($_REQUEST['port']) && is_string($_REQUEST['port']) ? $_REQUEST['port'] : '';
			$names = array(21 => 'ftp', 22 => 'ssh', 25 => 'smtp', 53 => 'dns', 80 => 'http', 110 => 'pop3', 143 => 'imap', 443 => 'https', 3306 => 'mysql', 5432 => 'postgresql');
			$open = array(22, 80, 443);
			$list = array();
			foreach(explode(',', $text) as $part){
				$range = explode('-', trim($part));
				$first = (int)$range[0];
				$last = isset($range[1]) ? (int)$range[1] : $first;
				for($p = max(1, $first); $p <= min(65535, $last) && count($list) < 200; $p++)
					$list[$p] = array('port' => $p, 'service' => isset($names[$p]) ? $names[$p] : '-', 'rtime' => number_format(rand(20, 900) / 100, 2, ',', '.').' ms', 'reply' => in_array($p, $open) ? 1 : 0);
			}
			$reply = count($list) ? array('success' => 1, 'list' => $list) : array('success' => 0, 'error' => 'Informe as portas no formato 22,80,8000-8010.');
			break;

		// terminal: respostas prontas para poucos comandos
		case 'terminal':
			$cmd = isset($_REQUEST['cmd']) && is_string($_REQUEST['cmd']) ? trim($_REQUEST['cmd']) : '';
			$outputs = array(
				'help' => "Comandos desta demonstração:\n  date  uptime  free  ls  help  clear",
				'date' => date('d/m/Y H:i:s'),
				'uptime' => ' '.date('H:i:s').' up 41 days,  3:12,  2 users,  load average: 0.42, 0.37, 0.31',
				'free' => "               total        used        free\nMem:        16777216     6291456    10485760\nSwap:        4194304      262144     3932160",
				'ls' => "backup    config    logs    scripts    temp"
			);
			$reply = array('cmd' => $cmd, 'output' => isset($outputs[$cmd]) ? $outputs[$cmd] : $cmd.': comando não encontrado (digite help)');
			break;
	}

	echo json_encode($reply);
