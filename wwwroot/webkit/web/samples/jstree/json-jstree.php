<?php

	require(__DIR__."/../../../../../core/webkit/http.php");
	require(__DIR__."/../../../../../core/webkit/phpb.php");
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/utils.php");

	function randlogin($fx=0){
		if(!$fx){
			$l = rand(5,15);
			$login = '';
			for($i=0;$i<=$l;$i++){$ch = chr(rand(97,122));$login .= $ch;}
		}else{
			// obter login baseado em um numero fixo
			$m1 = md5($fx).md5('tulipa'.$fx);
			$s = array(
			'a'=>'00,01,02,03,04,05,06,07','b'=>'08,09,10,11,12,13,14,15','c'=>'16,17,18,19,20,21,22,23','d'=>'24,25,26,27,28,29,30,31',
			'e'=>'31,33,34,35,36,37,38,39','f'=>'40,41,42,43,44,45,46,47','g'=>'48,49,50,51,52,53,54,55','h'=>'56,57,58,59,60,61,62,64',
			'i'=>'65,66,67,68,69,70,71,72','j'=>'73,73,75,76,77,78,79,80','k'=>'81,82,83,84,85,86,87,88','l'=>'89,90,91,92,93,94,95,96',
			'm'=>'97,98,99,a0,a1,a2,a3,a4','n'=>'a5,a6,a7,a8,a9,aa,ab,ac','o'=>'ad,ae,af,b0,b1,b2,b3,b4','p'=>'b5,b6,b7,b8,b9,ba,bb,bc',
			'q'=>'bd,be,bf,c0,c1,c2,c3,c4','r'=>'c5,c6,c7,c8,c9,ca,cb,cc','s'=>'cd,ce,cf,d0,d1,d2,d3,d4','t'=>'d5,d6,d7,d8,d9,da,db,dc',
			'u'=>'dd,de,df,e0,e1,e2,e3,e4','v'=>'e5,e6,e7,e8,e9,ea,eb,ec','x'=>'ed,ee,ef,f0,f1,f2,f3,f4','y'=>'f5,f6,f7,f8,f9,fa,fb,fc',
			'w'=>'fd,fe,ff'
			);
			foreach($s as $k=>$v){$n = explode(',', $v);foreach($n as $_n) $m1= str_replace($_n, $k, $m1);}
			$login = $m1;
		}
		$size = rand(4,12);
		$login = substr($login, 0, $size);
		return($login);
	}
	$groups = array('d128_u64', 'clientes_128k', 'clientes_64k', 'clientes_512k', 'cortesia');
	$sublinks = array('Contabilidade', 'Funcionários', 'Administração', 'Cortesia', 'Financeiro', 'Clientes');

	$list = request('list');
	$start = request_int('start');
	$stop = request_int('stop');
	if(!$start) $start = 2;
	if(!$stop) $stop = 6;
	
	$reply = array();
	if($list=='users'){
		$reply['users'] = array('icon'=>'user');
		$reply['groups'] = array('xicon'=>'groups');
		$reply['sublinks'] = array('xicon'=>'internet');
		
		// lista de usuarios
		$l = rand($start,$stop);
		for($i=1;$i<=$l;$i++){
			$user = randlogin($i);
			$reply[$user] = array('parent'=>'users');
		}
		
		// lista de grupos
		foreach($groups as $group){
			$reply[$group]=array('xicon'=>'group','parent'=>'groups');
			$a = rand(1,4);
			if($a==4) continue;
			for($b=1;$b<=$a;$b++){
				$reply[$group.'_'.$b] = array('parent'=>$group, 'label'=>'Member '.$b, 'icon'=>'user-medical');
			}
		}
		
		// lista de sub-links
		foreach($sublinks as $sublink) $reply[$sublink]=array('icon'=>'link','parent'=>'sublinks');

	//}elseif($list='clients'){	
	}
	
	//print_r($reply);
	
	$json = ujson_encode($reply);
	$json = str_replace('<', '&lt;', $json);
	$json = str_replace('>', '&gt;', $json);

	echo $json;


?>