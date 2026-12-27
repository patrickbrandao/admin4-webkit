

	// Registrar funcoes de callback
	cm_register_object_callback('jchart', jchart_component_get);
	cm_register_reply_callback('jchart', jchart_reply);
	cm_register_clean_callback('jchart', jchart_clean);
	cm_register_cleanup_callback('jchart', jchart_cleanup);

