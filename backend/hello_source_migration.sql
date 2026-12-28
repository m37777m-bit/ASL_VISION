-- Restore the original player selection if the HELLO seed source was synced.
UPDATE public.signs
SET video_source_url = 'https://www.youtube-nocookie.com/embed/FVjpLa8GqeM',
    video_creator = 'Signs (Dr. Bill Vicars)',
    video_license_url = NULL
WHERE id = 1
  AND upper(trim(label)) = 'HELLO'
  AND video_source_url IN (
    'https://commons.wikimedia.org/wiki/File:Hello1.ogv',
    'https://commons.wikimedia.org/wiki/File%3AHello1.ogv',
    'https://upload.wikimedia.org/wikipedia/commons/d/d3/Hello1.ogv',
    'https://github.com/StudioGalt/Sign-Language-Mocap-Archive/blob/main/SG%20ASL%20Dictionary/ASL%20H/SG%20ASL%20Hello%202024-6-9%20Upload/Documentation/SG%20ASL%20Hello%202024-6-9%20CC.mp4',
    'https://www.youtube.com/embed/FVjpLa8GqeM'
  );

SELECT id, label, video_source_url, video_creator, video_license_url
FROM public.signs
WHERE id = 1 AND upper(trim(label)) = 'HELLO';
