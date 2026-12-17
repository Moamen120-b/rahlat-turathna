const m = window.monaco.editor.getModels()[0];
m.setValue("select id, public, file_size_limit from storage.buckets where id = 'photos';\nselect policyname from pg_policies where policyname like 'photos%' or policyname like 'site_photos%' order by policyname;\nselect count(*) as rows_now from public.site_photos;\n");
return m.getValue().length;
