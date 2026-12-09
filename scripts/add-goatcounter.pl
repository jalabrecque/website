#!/usr/bin/perl
# Adds the GoatCounter tracking tag to standalone HTML pages that lack it.
# Standalone = a full HTML document (starts with <!DOCTYPE or <html>), such as
# knitted R Markdown pages in content/ or anything in static/. Pages built from
# Hugo templates get the tag from layouts/partials/custom_head.html instead.
# Usage: perl scripts/add-goatcounter.pl FILE...   (prints the files it changed)
# Whole site: find static content -name '*.htm*' -print0 | xargs -0 perl scripts/add-goatcounter.pl
use strict; use warnings;
my $tag = '<script data-goatcounter="https://jeremylabrecque.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
for my $f (@ARGV) {
  open(my $in, '<:raw', $f) or next; local $/; my $s = <$in>; close $in;
  next unless $s =~ /\A\s*(?:<!DOCTYPE|<html)/i;
  next if $s =~ m{gc\.zgo\.at/count\.js}i;
  next unless $s =~ s{</head>}{$tag\n</head>}i;
  open(my $out, '>:raw', $f) or die "cannot write $f: $!"; print $out $s; close $out;
  print "$f\n";
}
