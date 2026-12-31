import pip._vendor.truststore as t, runpy, sys
t.inject_into_ssl()   # verificación TLS completa con el almacén del sistema
sys.argv=sys.argv[1:]; runpy.run_path(sys.argv[0], run_name='__main__')
