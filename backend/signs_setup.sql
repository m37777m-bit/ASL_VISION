--
-- PostgreSQL database dump
--

\restrict eSOOytZqasKA45BZOmx4oxlfkSBrXLYHn01ntBp4wTrqgTSQNpaoKiWgnKm1Stc

-- Dumped from database version 19.0
-- Dumped by pg_dump version 19.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: signs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.signs (
    id integer NOT NULL,
    label text NOT NULL,
    video_source_url text,
    video_creator text,
    video_license_url text
);


--
-- Name: signs_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.signs ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.signs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: signs; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.signs (id, label, video_source_url, video_creator, video_license_url) OVERRIDING SYSTEM VALUE VALUES (1, 'HELLO', 'https://commons.wikimedia.org/wiki/File:Hello1.ogv', 'E5SUON', 'https://creativecommons.org/licenses/by-sa/3.0/');


--
-- Name: signs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.signs_id_seq', 1, true);


--
-- Name: signs signs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.signs
    ADD CONSTRAINT signs_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict eSOOytZqasKA45BZOmx4oxlfkSBrXLYHn01ntBp4wTrqgTSQNpaoKiWgnKm1Stc

