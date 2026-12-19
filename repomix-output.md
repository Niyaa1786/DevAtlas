This file is a merged representation of a subset of the codebase, containing specifically included files, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: DevAtlas
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
DevAtlas/
  .git/
    gk/
      config
    hooks/
      applypatch-msg.sample
      commit-msg.sample
      fsmonitor-watchman.sample
      post-update.sample
      pre-applypatch.sample
      pre-commit.sample
      pre-merge-commit.sample
      pre-push.sample
      pre-rebase.sample
      pre-receive.sample
      prepare-commit-msg.sample
      push-to-checkout.sample
      sendemail-validate.sample
      update.sample
    info/
      exclude
      refs
    objects/
      01/
        52874b72d28e40170fef289e3e9c5015517bcb
      02/
        6a57d81dc235610295cc4314352dd704bb553c
      04/
        3f43c59d52a488713feff7f75e5a8adf3d28be
      08/
        5e16fcc1c220ea26592e0d6b09c605f37eeba2
      0a/
        daef11eb8261ebf44499ebfa9f3335b471cd69
      0c/
        fac8fa66d35fc84ea60aa3dd382c4bdfff02a2
      20/
        5e914bc9f2d36825ffe3721e1c5e41144cc782
      23/
        33c5057b5de27d7f3d1542149453cf05a959db
      29/
        adcd15e39a4b773e64e462647bb3bb657711e3
      31/
        206c73898f52639ba57150f94b60e013fbf90c
      35/
        0e621072c736e6e9115d6090e73803269b47f3
      36/
        7b93211adfe1d4b1ff1e6ff0482c6fb9056890
        c5c9560869d02bf05e32ca5f7e5ec614827cbe
      3b/
        86c0e58795fb4dcc9758c18f5d1a12ae688d81
      44/
        aa349b2a5c74be4b4d006cb0b5ff5625bd3918
      46/
        80f6045c0a2a5a0889c4d07b17eb08a51b81d2
      48/
        6c61695aaeb36054736a8c29ac51c83933f344
      4e/
        257460144da877005e83f7ecfc35b867b8a8e9
        431280b9be8ccb43db7bfd6f00af9857ac2a02
      53/
        fc78292ce4d14e6e9dba26498b6cc175e01268
      55/
        89cb0e60187c119ee4dbe3e04fd2264742d2bd
      5a/
        b9a5d1259c36184eb49d594915e15db1c57b6a
        bc7bf921d8cf24cc4ec562cecfcb8e50d8d7d8
      60/
        e5e8d79214c90df259ba7d4529b1c1fe20cb65
      62/
        43193490d07c916425a18bc7f063c1e322d491
        c27c5e558245e5eeed65a92eb3c62171488122
      66/
        129713ee0372e704687f6c32c18f48a1737a09
      67/
        f45ae5fbdb8f6f5b035f39914f7101e05ce876
      68/
        d17d92fa52ca9b9b32fbe53993b5e55ada45b3
      69/
        ad43f05c2162c760df1352bfd2227586c9796a
      6c/
        3a21bd703db21c45aad2878ba500377a8fe051
      6e/
        034b3602df44132960e9944f7c25da7f0d7b35
        6e2bb376559ad44279e0ff28791b89746703a8
        e35442839cd018be018a30ae31aa9b30d53a48
      74/
        44fb02a8643f5700c25137ad0e185fff210523
      78/
        90b76d736b892f13da909beb9d9ad96840a270
      7a/
        bf2de94f5b509ff694e9d2ebf8f25935461da8
      7b/
        5cb7a05a2ca92ab86fe798cdc05bb6d9b6b5f8
      7c/
        4c62348e67621c3803eb7a2123de7c2731b3bb
      83/
        b5bf2d57b8cf9a380cd0cf32738d8540b9ffdc
      89/
        80c7bda9195a3731c51da7c1ad9d0bf8295c28
      8c/
        62655638d463abf7fb8a368ea8fa8898920b79
      97/
        3c8f938258ffd3aa828336e34037951dc373c3
      9c/
        8ca3d598156ed30bc357cf130dc399f0fceb87
      a8/
        2b04203ffc8efd7e4a733ffebd6639a70a8885
      ad/
        1483cc685fe5277447c8e96475f6b074423bed
      ae/
        78ab724741a9f7b216ae196a7ee16e1c042111
      af/
        e190e6c0a755b09de0ca7b11a43534c401f890
      ba/
        ed59f10f26773037f5cc3b256a57084b87c2c3
      bf/
        8b9b39ecffdc6b1d3f1c1b3e719bae64cab93e
      c3/
        656cfb9f9c99908b49db98083d3d65c731d417
      cb/
        6a0196b98ad1d973e583832d09e3e3ebac052e
      d1/
        e252130c574faa97fe66eb7e0041eadbaa67cb
      d2/
        03ee73c76cba00fb3346498c40cf8e850a6d24
      d3/
        609902721567dd3b73c6c5907681207d44ef1c
      db/
        dac856f9b0c5bec8e44fc88d8202e836456a4e
      e8/
        0832f8ac13ddc5bdd1e63277f251f6a85f24f2
      ec/
        1eee2e7ee83a5a2461197a17edf0cd7a08fca9
        2ba7ca0e1dbbc57a58b64f0c914c2bd1c3f552
      ee/
        f6f7e2b95640de527fd8fcc96977fdd3931d36
      f1/
        2c452a86e8e0fb0ea09b22ec9fce5d7000578e
      f5/
        1c80bfeb7255267c1509595449c62aacc14d98
      f6/
        3d919b2d3972353517db02c0cbc9ab6daea198
      f8/
        f95c9f3a71e1fc44603255ba5025e1e2dca93a
      info/
        commit-graphs/
          commit-graph-chain
          graph-9cf0062951a85be14cae78fa544dc960c3c77a63.graph
          graph-c87f3e1c877ca4dacea23b947799849d1121ecde.graph
          graph-f8c3f59f0738b0388be337800df505d11671dfcc.graph
        packs
      pack/
        multi-pack-index
        pack-2133c78bc0c07a544affbc1940de3ccc526614ac.idx
        pack-2133c78bc0c07a544affbc1940de3ccc526614ac.pack
        pack-2133c78bc0c07a544affbc1940de3ccc526614ac.rev
    refs/
      heads/
        main
      remotes/
        origin/
          HEAD
          main
    COMMIT_EDITMSG
    config
    description
    FETCH_HEAD
    HEAD
    index
    ORIG_HEAD
  src/
    components/
      ui/
        accordion/
          Accordion.vue
          AccordionContent.vue
          AccordionItem.vue
          AccordionTrigger.vue
          index.ts
        alert/
          Alert.vue
          AlertDescription.vue
          AlertTitle.vue
          index.ts
        badge/
          Badge.vue
          index.ts
        button/
          Button.vue
          index.ts
        card/
          Card.vue
          CardAction.vue
          CardContent.vue
          CardDescription.vue
          CardFooter.vue
          CardHeader.vue
          CardTitle.vue
          index.ts
        collapsible/
          Collapsible.vue
          CollapsibleContent.vue
          CollapsibleTrigger.vue
          index.ts
        command/
          Command.vue
          CommandDialog.vue
          CommandEmpty.vue
          CommandGroup.vue
          CommandInput.vue
          CommandItem.vue
          CommandList.vue
          CommandSeparator.vue
          CommandShortcut.vue
          index.ts
        dialog/
          Dialog.vue
          DialogClose.vue
          DialogContent.vue
          DialogDescription.vue
          DialogFooter.vue
          DialogHeader.vue
          DialogOverlay.vue
          DialogScrollContent.vue
          DialogTitle.vue
          DialogTrigger.vue
          index.ts
        radio-group/
          index.ts
          RadioGroup.vue
          RadioGroupItem.vue
        scroll-area/
          index.ts
          ScrollArea.vue
          ScrollBar.vue
        sheet/
          index.ts
          Sheet.vue
          SheetClose.vue
          SheetContent.vue
          SheetDescription.vue
          SheetFooter.vue
          SheetHeader.vue
          SheetOverlay.vue
          SheetTitle.vue
          SheetTrigger.vue
        sonner/
          index.ts
          Sonner.vue
        table/
          index.ts
          Table.vue
          TableBody.vue
          TableCaption.vue
          TableCell.vue
          TableEmpty.vue
          TableFooter.vue
          TableHead.vue
          TableHeader.vue
          TableRow.vue
        tabs/
          index.ts
          Tabs.vue
          TabsContent.vue
          TabsList.vue
          TabsTrigger.vue
        tooltip/
          index.ts
          Tooltip.vue
          TooltipContent.vue
          TooltipProvider.vue
          TooltipTrigger.vue
      CodeBlock.vue
      DocsReference.vue
      LessonLayout.vue
      Navbar.vue
      Quiz.vue
      SearchCommand.vue
      Sidebar.vue
      SyntaxBreakdown.vue
    composables/
      useContent.ts
      useLessons.ts
      useTheme.ts
    content/
      frontend/
        frameworks/
          vue/
            lessons/
              01-intro-setup.md
              02-template-syntax.md
              03-reactivity.md
              04-computed-watch.md
              05-conditional-list.md
              06-events-forms.md
              07-components-props-emit.md
              08-slots.md
              09-lifecycle.md
              10-composables.md
              11-provide-inject.md
              12-typing-vue-ts.md
              13-router-setup.md
              14-dynamic-routes.md
              15-nested-routes.md
              16-navigation.md
            meta.ts
        languages/
          javascript/
            meta.ts
        libraries/
          axios-zod/
            lessons/
              01-intro.md
            meta.ts
      tracks.ts
    lib/
      frontmatter.ts
      icons.ts
      markdown.ts
      shiki.ts
      slugify.ts
    router/
      index.ts
    styles/
      tokens.css
    types/
      content.ts
    views/
      Cheatsheet.vue
      CourseHome.vue
      Home.vue
      Lesson.vue
      Playground.vue
      TrackHome.vue
    App.vue
    main.ts
    vite-env.d.ts
  .gitignore
  AGENT.md
  components.json
  index.html
  package.json
  PROGRESS.md
  README.md
  ROADMAP.md
  tsconfig.app.json
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
````

# Files

## File: DevAtlas/.git/gk/config
````
[branch "main"]
	gk-last-accessed = 2026-12-19T11:42:15.339Z
	gk-last-modified = 2026-12-19T11:33:14.436Z
````

## File: DevAtlas/.git/hooks/applypatch-msg.sample
````
#!/bin/sh
#
# An example hook script to check the commit log message taken by
# applypatch from an e-mail message.
#
# The hook should exit with non-zero status after issuing an
# appropriate message if it wants to stop the commit.  The hook is
# allowed to edit the commit message file.
#
# To enable this hook, rename this file to "applypatch-msg".

. git-sh-setup
commitmsg="$(git rev-parse --git-path hooks/commit-msg)"
test -x "$commitmsg" && exec "$commitmsg" ${1+"$@"}
:
````

## File: DevAtlas/.git/hooks/commit-msg.sample
````
#!/bin/sh
#
# An example hook script to check the commit log message.
# Called by "git commit" with one argument, the name of the file
# that has the commit message.  The hook should exit with non-zero
# status after issuing an appropriate message if it wants to stop the
# commit.  The hook is allowed to edit the commit message file.
#
# To enable this hook, rename this file to "commit-msg".

# Uncomment the below to add a Signed-off-by line to the message.
# Doing this in a hook is a bad idea in general, but the prepare-commit-msg
# hook is more suited to it.
#
# SOB=$(git var GIT_AUTHOR_IDENT | sed -n 's/^\(.*>\).*$/Signed-off-by: \1/p')
# grep -qs "^$SOB" "$1" || echo "$SOB" >> "$1"

# This example catches duplicate Signed-off-by lines and messages that
# would confuse 'git am'.

ret=0

test "" = "$(grep '^Signed-off-by: ' "$1" |
	 sort | uniq -c | sed -e '/^[ 	]*1[ 	]/d')" || {
	echo >&2 Duplicate Signed-off-by lines.
	ret=1
}

comment_re="$(
	{
		git config --get-regexp "^core\.comment(char|string)\$" ||
			echo '#'
	} | sed -n -e '
		${
			s/^[^ ]* //
			s|[][*./\]|\\&|g
			s/^auto$/[#;@!$%^&|:]/
			p
		}'
)"
scissors_line="^${comment_re} -\{8,\} >8 -\{8,\}\$"
comment_line="^${comment_re}.*"
blank_line='^[ 	]*$'
# Disallow lines starting with "diff -" or "Index: " in the body of the
# message. Stop looking if we see a scissors line.
line="$(sed -n -e "
	# Skip comments and blank lines at the start of the file.
	/${scissors_line}/q
	/${comment_line}/d
	/${blank_line}/d
	# The first paragraph will become the subject header so
	# does not need to be checked.
	: subject
	n
	/${scissors_line}/q
	/${blank_line}/!b subject
	# Check the body of the message for problematic
	# prefixes.
	: body
	n
	/${scissors_line}/q
	/${comment_line}/b body
	/^diff -/{p;q;}
	/^Index: /{p;q;}
	b body
	" "$1")"
if test -n "$line"
then
	echo >&2 "Message contains a diff that will confuse 'git am'."
	echo >&2 "To fix this indent the diff."
	ret=1
fi

exit $ret
````

## File: DevAtlas/.git/hooks/fsmonitor-watchman.sample
````
#!/usr/bin/perl

use strict;
use warnings;
use IPC::Open2;

# An example hook script to integrate Watchman
# (https://facebook.github.io/watchman/) with git to speed up detecting
# new and modified files.
#
# The hook is passed a version (currently 2) and last update token
# formatted as a string and outputs to stdout a new update token and
# all files that have been modified since the update token. Paths must
# be relative to the root of the working tree and separated by a single NUL.
#
# To enable this hook, rename this file to "query-watchman" and set
# 'git config core.fsmonitor .git/hooks/query-watchman'
#
my ($version, $last_update_token) = @ARGV;

# Uncomment for debugging
# print STDERR "$0 $version $last_update_token\n";

# Check the hook interface version
if ($version ne 2) {
	die "Unsupported query-fsmonitor hook version '$version'.\n" .
	    "Falling back to scanning...\n";
}

my $git_work_tree = get_working_dir();

my $json_pkg;
eval {
	require JSON::XS;
	$json_pkg = "JSON::XS";
	1;
} or do {
	require JSON::PP;
	$json_pkg = "JSON::PP";
};

launch_watchman();

sub launch_watchman {
	my $o = watchman_query();
	if (is_work_tree_watched($o)) {
		output_result($o->{clock}, @{$o->{files}});
	}
}

sub output_result {
	my ($clockid, @files) = @_;

	# Uncomment for debugging watchman output
	# open (my $fh, ">", ".git/watchman-output.out");
	# binmode $fh, ":utf8";
	# print $fh "$clockid\n@files\n";
	# close $fh;

	binmode STDOUT, ":utf8";
	print $clockid;
	print "\0";
	local $, = "\0";
	print @files;
}

sub watchman_clock {
	my $response = qx/watchman clock "$git_work_tree"/;
	die "Failed to get clock id on '$git_work_tree'.\n" .
		"Falling back to scanning...\n" if $? != 0;

	return $json_pkg->new->utf8->decode($response);
}

sub watchman_query {
	my $pid = open2(\*CHLD_OUT, \*CHLD_IN, 'watchman -j --no-pretty')
	or die "open2() failed: $!\n" .
	"Falling back to scanning...\n";

	# In the query expression below we're asking for names of files that
	# changed since $last_update_token but not from the .git folder.
	#
	# To accomplish this, we're using the "since" generator to use the
	# recency index to select candidate nodes and "fields" to limit the
	# output to file names only. Then we're using the "expression" term to
	# further constrain the results.
	my $last_update_line = "";
	if (substr($last_update_token, 0, 1) eq "c") {
		$last_update_token = "\"$last_update_token\"";
		$last_update_line = qq[\n"since": $last_update_token,];
	}
	my $query = <<"	END";
		["query", "$git_work_tree", {$last_update_line
			"fields": ["name"],
			"expression": ["not", ["dirname", ".git"]]
		}]
	END

	# Uncomment for debugging the watchman query
	# open (my $fh, ">", ".git/watchman-query.json");
	# print $fh $query;
	# close $fh;

	print CHLD_IN $query;
	close CHLD_IN;
	my $response = do {local $/; <CHLD_OUT>};

	# Uncomment for debugging the watch response
	# open ($fh, ">", ".git/watchman-response.json");
	# print $fh $response;
	# close $fh;

	die "Watchman: command returned no output.\n" .
	"Falling back to scanning...\n" if $response eq "";
	die "Watchman: command returned invalid output: $response\n" .
	"Falling back to scanning...\n" unless $response =~ /^\{/;

	return $json_pkg->new->utf8->decode($response);
}

sub is_work_tree_watched {
	my ($output) = @_;
	my $error = $output->{error};
	if ($error and $error =~ m/unable to resolve root .* directory (.*) is not watched/) {
		my $response = qx/watchman watch "$git_work_tree"/;
		die "Failed to make watchman watch '$git_work_tree'.\n" .
		    "Falling back to scanning...\n" if $? != 0;
		$output = $json_pkg->new->utf8->decode($response);
		$error = $output->{error};
		die "Watchman: $error.\n" .
		"Falling back to scanning...\n" if $error;

		# Uncomment for debugging watchman output
		# open (my $fh, ">", ".git/watchman-output.out");
		# close $fh;

		# Watchman will always return all files on the first query so
		# return the fast "everything is dirty" flag to git and do the
		# Watchman query just to get it over with now so we won't pay
		# the cost in git to look up each individual file.
		my $o = watchman_clock();
		$error = $o->{error};

		die "Watchman: $error.\n" .
		"Falling back to scanning...\n" if $error;

		output_result($o->{clock}, ("/"));
		return 0;
	}

	die "Watchman: $error.\n" .
	"Falling back to scanning...\n" if $error;

	return 1;
}

sub get_working_dir {
	my $working_dir;
	if ($^O =~ 'msys' || $^O =~ 'cygwin') {
		$working_dir = Win32::GetCwd();
		$working_dir =~ tr/\\/\//;
	} else {
		require Cwd;
		$working_dir = Cwd::cwd();
	}

	return $working_dir;
}
````

## File: DevAtlas/.git/hooks/post-update.sample
````
#!/bin/sh
#
# An example hook script to prepare a packed repository for use over
# dumb transports.
#
# To enable this hook, rename this file to "post-update".

exec git update-server-info
````

## File: DevAtlas/.git/hooks/pre-applypatch.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed
# by applypatch from an e-mail message.
#
# The hook should exit with non-zero status after issuing an
# appropriate message if it wants to stop the commit.
#
# To enable this hook, rename this file to "pre-applypatch".

. git-sh-setup
precommit="$(git rev-parse --git-path hooks/pre-commit)"
test -x "$precommit" && exec "$precommit" ${1+"$@"}
:
````

## File: DevAtlas/.git/hooks/pre-commit.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed.
# Called by "git commit" with no arguments.  The hook should
# exit with non-zero status after issuing an appropriate message if
# it wants to stop the commit.
#
# To enable this hook, rename this file to "pre-commit".

if git rev-parse --verify HEAD >/dev/null 2>&1
then
	against=HEAD
else
	# Initial commit: diff against an empty tree object
	against=$(git hash-object -t tree /dev/null)
fi

# If you want to allow non-ASCII filenames set this variable to true.
allownonascii=$(git config --type=bool hooks.allownonascii)

# Redirect output to stderr.
exec 1>&2

# Cross platform projects tend to avoid non-ASCII filenames; prevent
# them from being added to the repository. We exploit the fact that the
# printable range starts at the space character and ends with tilde.
if [ "$allownonascii" != "true" ] &&
	# Note that the use of brackets around a tr range is ok here, (it's
	# even required, for portability to Solaris 10's /usr/bin/tr), since
	# the square bracket bytes happen to fall in the designated range.
	test $(git diff-index --cached --name-only --diff-filter=A -z $against |
	  LC_ALL=C tr -d '[ -~]\0' | wc -c) != 0
then
	cat <<\EOF
Error: Attempt to add a non-ASCII file name.

This can cause problems if you want to work with people on other platforms.

To be portable it is advisable to rename the file.

If you know what you are doing you can disable this check using:

  git config hooks.allownonascii true
EOF
	exit 1
fi

# If there are whitespace errors, print the offending file names and fail.
exec git diff-index --check --cached $against --
````

## File: DevAtlas/.git/hooks/pre-merge-commit.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed.
# Called by "git merge" with no arguments.  The hook should
# exit with non-zero status after issuing an appropriate message to
# stderr if it wants to stop the merge commit.
#
# To enable this hook, rename this file to "pre-merge-commit".

. git-sh-setup
test -x "$GIT_DIR/hooks/pre-commit" &&
        exec "$GIT_DIR/hooks/pre-commit"
:
````

## File: DevAtlas/.git/hooks/pre-push.sample
````
#!/bin/sh

# An example hook script to verify what is about to be pushed.  Called by "git
# push" after it has checked the remote status, but before anything has been
# pushed.  If this script exits with a non-zero status nothing will be pushed.
#
# This hook is called with the following parameters:
#
# $1 -- Name of the remote to which the push is being done
# $2 -- URL to which the push is being done
#
# If pushing without using a named remote those arguments will be equal.
#
# Information about the commits which are being pushed is supplied as lines to
# the standard input in the form:
#
#   <local ref> <local oid> <remote ref> <remote oid>
#
# This sample shows how to prevent push of commits where the log message starts
# with "WIP" (work in progress).

remote="$1"
url="$2"

zero=$(git hash-object --stdin </dev/null | tr '[0-9a-f]' '0')

while read local_ref local_oid remote_ref remote_oid
do
	if test "$local_oid" = "$zero"
	then
		# Handle delete
		:
	else
		if test "$remote_oid" = "$zero"
		then
			# New branch, examine all commits
			range="$local_oid"
		else
			# Update to existing branch, examine new commits
			range="$remote_oid..$local_oid"
		fi

		# Check for WIP commit
		commit=$(git rev-list -n 1 --grep '^WIP' "$range")
		if test -n "$commit"
		then
			echo >&2 "Found WIP commit in $local_ref, not pushing"
			exit 1
		fi
	fi
done

exit 0
````

## File: DevAtlas/.git/hooks/pre-rebase.sample
````
#!/bin/sh
#
# Copyright (c) 2006, 2008 Junio C Hamano
#
# The "pre-rebase" hook is run just before "git rebase" starts doing
# its job, and can prevent the command from running by exiting with
# non-zero status.
#
# The hook is called with the following parameters:
#
# $1 -- the upstream the series was forked from.
# $2 -- the branch being rebased (or empty when rebasing the current branch).
#
# This sample shows how to prevent topic branches that are already
# merged to 'next' branch from getting rebased, because allowing it
# would result in rebasing already published history.

publish=next
basebranch="$1"
if test "$#" = 2
then
	topic="refs/heads/$2"
else
	topic=`git symbolic-ref HEAD` ||
	exit 0 ;# we do not interrupt rebasing detached HEAD
fi

case "$topic" in
refs/heads/??/*)
	;;
*)
	exit 0 ;# we do not interrupt others.
	;;
esac

# Now we are dealing with a topic branch being rebased
# on top of master.  Is it OK to rebase it?

# Does the topic really exist?
git show-ref -q "$topic" || {
	echo >&2 "No such branch $topic"
	exit 1
}

# Is topic fully merged to master?
not_in_master=`git rev-list --pretty=oneline ^master "$topic"`
if test -z "$not_in_master"
then
	echo >&2 "$topic is fully merged to master; better remove it."
	exit 1 ;# we could allow it, but there is no point.
fi

# Is topic ever merged to next?  If so you should not be rebasing it.
only_next_1=`git rev-list ^master "^$topic" ${publish} | sort`
only_next_2=`git rev-list ^master           ${publish} | sort`
if test "$only_next_1" = "$only_next_2"
then
	not_in_topic=`git rev-list "^$topic" master`
	if test -z "$not_in_topic"
	then
		echo >&2 "$topic is already up to date with master"
		exit 1 ;# we could allow it, but there is no point.
	else
		exit 0
	fi
else
	not_in_next=`git rev-list --pretty=oneline ^${publish} "$topic"`
	/usr/bin/perl -e '
		my $topic = $ARGV[0];
		my $msg = "* $topic has commits already merged to public branch:\n";
		my (%not_in_next) = map {
			/^([0-9a-f]+) /;
			($1 => 1);
		} split(/\n/, $ARGV[1]);
		for my $elem (map {
				/^([0-9a-f]+) (.*)$/;
				[$1 => $2];
			} split(/\n/, $ARGV[2])) {
			if (!exists $not_in_next{$elem->[0]}) {
				if ($msg) {
					print STDERR $msg;
					undef $msg;
				}
				print STDERR " $elem->[1]\n";
			}
		}
	' "$topic" "$not_in_next" "$not_in_master"
	exit 1
fi

<<\DOC_END

This sample hook safeguards topic branches that have been
published from being rewound.

The workflow assumed here is:

 * Once a topic branch forks from "master", "master" is never
   merged into it again (either directly or indirectly).

 * Once a topic branch is fully cooked and merged into "master",
   it is deleted.  If you need to build on top of it to correct
   earlier mistakes, a new topic branch is created by forking at
   the tip of the "master".  This is not strictly necessary, but
   it makes it easier to keep your history simple.

 * Whenever you need to test or publish your changes to topic
   branches, merge them into "next" branch.

The script, being an example, hardcodes the publish branch name
to be "next", but it is trivial to make it configurable via
$GIT_DIR/config mechanism.

With this workflow, you would want to know:

(1) ... if a topic branch has ever been merged to "next".  Young
    topic branches can have stupid mistakes you would rather
    clean up before publishing, and things that have not been
    merged into other branches can be easily rebased without
    affecting other people.  But once it is published, you would
    not want to rewind it.

(2) ... if a topic branch has been fully merged to "master".
    Then you can delete it.  More importantly, you should not
    build on top of it -- other people may already want to
    change things related to the topic as patches against your
    "master", so if you need further changes, it is better to
    fork the topic (perhaps with the same name) afresh from the
    tip of "master".

Let's look at this example:

		   o---o---o---o---o---o---o---o---o---o "next"
		  /       /           /           /
		 /   a---a---b A     /           /
		/   /               /           /
	       /   /   c---c---c---c B         /
	      /   /   /             \         /
	     /   /   /   b---b C     \       /
	    /   /   /   /             \     /
    ---o---o---o---o---o---o---o---o---o---o---o "master"


A, B and C are topic branches.

 * A has one fix since it was merged up to "next".

 * B has finished.  It has been fully merged up to "master" and "next",
   and is ready to be deleted.

 * C has not merged to "next" at all.

We would want to allow C to be rebased, refuse A, and encourage
B to be deleted.

To compute (1):

	git rev-list ^master ^topic next
	git rev-list ^master        next

	if these match, topic has not merged in next at all.

To compute (2):

	git rev-list master..topic

	if this is empty, it is fully merged to "master".

DOC_END
````

## File: DevAtlas/.git/hooks/pre-receive.sample
````
#!/bin/sh
#
# An example hook script to make use of push options.
# The example simply echoes all push options that start with 'echoback='
# and rejects all pushes when the "reject" push option is used.
#
# To enable this hook, rename this file to "pre-receive".

if test -n "$GIT_PUSH_OPTION_COUNT"
then
	i=0
	while test "$i" -lt "$GIT_PUSH_OPTION_COUNT"
	do
		eval "value=\$GIT_PUSH_OPTION_$i"
		case "$value" in
		echoback=*)
			echo "echo from the pre-receive-hook: ${value#*=}" >&2
			;;
		reject)
			exit 1
		esac
		i=$((i + 1))
	done
fi
````

## File: DevAtlas/.git/hooks/prepare-commit-msg.sample
````
#!/bin/sh
#
# An example hook script to prepare the commit log message.
# Called by "git commit" with the name of the file that has the
# commit message, followed by the description of the commit
# message's source.  The hook's purpose is to edit the commit
# message file.  If the hook fails with a non-zero status,
# the commit is aborted.
#
# To enable this hook, rename this file to "prepare-commit-msg".

# This hook includes three examples. The first one removes the
# "# Please enter the commit message..." help message.
#
# The second includes the output of "git diff --name-status -r"
# into the message, just before the "git status" output.  It is
# commented because it doesn't cope with --amend or with squashed
# commits.
#
# The third example adds a Signed-off-by line to the message, that can
# still be edited.  This is rarely a good idea.

COMMIT_MSG_FILE=$1
COMMIT_SOURCE=$2
SHA1=$3

/usr/bin/perl -i.bak -ne 'print unless(m/^. Please enter the commit message/..m/^#$/)' "$COMMIT_MSG_FILE"

# case "$COMMIT_SOURCE,$SHA1" in
#  ,|template,)
#    /usr/bin/perl -i.bak -pe '
#       print "\n" . `git diff --cached --name-status -r`
# 	 if /^#/ && $first++ == 0' "$COMMIT_MSG_FILE" ;;
#  *) ;;
# esac

# SOB=$(git var GIT_COMMITTER_IDENT | sed -n 's/^\(.*>\).*$/Signed-off-by: \1/p')
# git interpret-trailers --in-place --trailer "$SOB" "$COMMIT_MSG_FILE"
# if test -z "$COMMIT_SOURCE"
# then
#   /usr/bin/perl -i.bak -pe 'print "\n" if !$first_line++' "$COMMIT_MSG_FILE"
# fi
````

## File: DevAtlas/.git/hooks/push-to-checkout.sample
````
#!/bin/sh

# An example hook script to update a checked-out tree on a git push.
#
# This hook is invoked by git-receive-pack(1) when it reacts to git
# push and updates reference(s) in its repository, and when the push
# tries to update the branch that is currently checked out and the
# receive.denyCurrentBranch configuration variable is set to
# updateInstead.
#
# By default, such a push is refused if the working tree and the index
# of the remote repository has any difference from the currently
# checked out commit; when both the working tree and the index match
# the current commit, they are updated to match the newly pushed tip
# of the branch. This hook is to be used to override the default
# behaviour; however the code below reimplements the default behaviour
# as a starting point for convenient modification.
#
# The hook receives the commit with which the tip of the current
# branch is going to be updated:
commit=$1

# It can exit with a non-zero status to refuse the push (when it does
# so, it must not modify the index or the working tree).
die () {
	echo >&2 "$*"
	exit 1
}

# Or it can make any necessary changes to the working tree and to the
# index to bring them to the desired state when the tip of the current
# branch is updated to the new commit, and exit with a zero status.
#
# For example, the hook can simply run git read-tree -u -m HEAD "$1"
# in order to emulate git fetch that is run in the reverse direction
# with git push, as the two-tree form of git read-tree -u -m is
# essentially the same as git switch or git checkout that switches
# branches while keeping the local changes in the working tree that do
# not interfere with the difference between the branches.

# The below is a more-or-less exact translation to shell of the C code
# for the default behaviour for git's push-to-checkout hook defined in
# the push_to_deploy() function in builtin/receive-pack.c.
#
# Note that the hook will be executed from the repository directory,
# not from the working tree, so if you want to perform operations on
# the working tree, you will have to adapt your code accordingly, e.g.
# by adding "cd .." or using relative paths.

if ! git update-index -q --ignore-submodules --refresh
then
	die "Up-to-date check failed"
fi

if ! git diff-files --quiet --ignore-submodules --
then
	die "Working directory has unstaged changes"
fi

# This is a rough translation of:
#
#   head_has_history() ? "HEAD" : EMPTY_TREE_SHA1_HEX
if git cat-file -e HEAD 2>/dev/null
then
	head=HEAD
else
	head=$(git hash-object -t tree --stdin </dev/null)
fi

if ! git diff-index --quiet --cached --ignore-submodules $head --
then
	die "Working directory has staged changes"
fi

if ! git read-tree -u -m "$commit"
then
	die "Could not update working tree to new HEAD"
fi
````

## File: DevAtlas/.git/hooks/sendemail-validate.sample
````
#!/bin/sh

# An example hook script to validate a patch (and/or patch series) before
# sending it via email.
#
# The hook should exit with non-zero status after issuing an appropriate
# message if it wants to prevent the email(s) from being sent.
#
# To enable this hook, rename this file to "sendemail-validate".
#
# By default, it will only check that the patch(es) can be applied on top of
# the default upstream branch without conflicts in a secondary worktree. After
# validation (successful or not) of the last patch of a series, the worktree
# will be deleted.
#
# The following config variables can be set to change the default remote and
# remote ref that are used to apply the patches against:
#
#   sendemail.validateRemote (default: origin)
#   sendemail.validateRemoteRef (default: HEAD)
#
# Replace the TODO placeholders with appropriate checks according to your
# needs.

validate_cover_letter () {
	file="$1"
	# TODO: Replace with appropriate checks (e.g. spell checking).
	true
}

validate_patch () {
	file="$1"
	# Ensure that the patch applies without conflicts.
	git am -3 "$file" || return
	# TODO: Replace with appropriate checks for this patch
	# (e.g. checkpatch.pl).
	true
}

validate_series () {
	# TODO: Replace with appropriate checks for the whole series
	# (e.g. quick build, coding style checks, etc.).
	true
}

# main -------------------------------------------------------------------------

if test "$GIT_SENDEMAIL_FILE_COUNTER" = 1
then
	remote=$(git config --default origin --get sendemail.validateRemote) &&
	ref=$(git config --default HEAD --get sendemail.validateRemoteRef) &&
	worktree=$(mktemp --tmpdir -d sendemail-validate.XXXXXXX) &&
	git worktree add -fd --checkout "$worktree" "refs/remotes/$remote/$ref" &&
	git config --replace-all sendemail.validateWorktree "$worktree"
else
	worktree=$(git config --get sendemail.validateWorktree)
fi || {
	echo "sendemail-validate: error: failed to prepare worktree" >&2
	exit 1
}

unset GIT_DIR GIT_WORK_TREE
cd "$worktree" &&

if grep -q "^diff --git " "$1"
then
	validate_patch "$1"
else
	validate_cover_letter "$1"
fi &&

if test "$GIT_SENDEMAIL_FILE_COUNTER" = "$GIT_SENDEMAIL_FILE_TOTAL"
then
	git config --unset-all sendemail.validateWorktree &&
	trap 'git worktree remove -ff "$worktree"' EXIT &&
	validate_series
fi
````

## File: DevAtlas/.git/hooks/update.sample
````
#!/bin/sh
#
# An example hook script to block unannotated tags from entering.
# Called by "git receive-pack" with arguments: refname sha1-old sha1-new
#
# To enable this hook, rename this file to "update".
#
# Config
# ------
# hooks.allowunannotated
#   This boolean sets whether unannotated tags will be allowed into the
#   repository.  By default they won't be.
# hooks.allowdeletetag
#   This boolean sets whether deleting tags will be allowed in the
#   repository.  By default they won't be.
# hooks.allowmodifytag
#   This boolean sets whether a tag may be modified after creation. By default
#   it won't be.
# hooks.allowdeletebranch
#   This boolean sets whether deleting branches will be allowed in the
#   repository.  By default they won't be.
# hooks.denycreatebranch
#   This boolean sets whether remotely creating branches will be denied
#   in the repository.  By default this is allowed.
#

# --- Command line
refname="$1"
oldrev="$2"
newrev="$3"

# --- Safety check
if [ -z "$GIT_DIR" ]; then
	echo "Don't run this script from the command line." >&2
	echo " (if you want, you could supply GIT_DIR then run" >&2
	echo "  $0 <ref> <oldrev> <newrev>)" >&2
	exit 1
fi

if [ -z "$refname" -o -z "$oldrev" -o -z "$newrev" ]; then
	echo "usage: $0 <ref> <oldrev> <newrev>" >&2
	exit 1
fi

# --- Config
allowunannotated=$(git config --type=bool hooks.allowunannotated)
allowdeletebranch=$(git config --type=bool hooks.allowdeletebranch)
denycreatebranch=$(git config --type=bool hooks.denycreatebranch)
allowdeletetag=$(git config --type=bool hooks.allowdeletetag)
allowmodifytag=$(git config --type=bool hooks.allowmodifytag)

# check for no description
projectdesc=$(sed -e '1q' "$GIT_DIR/description")
case "$projectdesc" in
"Unnamed repository"* | "")
	echo "*** Project description file hasn't been set" >&2
	exit 1
	;;
esac

# --- Check types
# if $newrev is 0000...0000, it's a commit to delete a ref.
zero=$(git hash-object --stdin </dev/null | tr '[0-9a-f]' '0')
if [ "$newrev" = "$zero" ]; then
	newrev_type=delete
else
	newrev_type=$(git cat-file -t $newrev)
fi

case "$refname","$newrev_type" in
	refs/tags/*,commit)
		# un-annotated tag
		short_refname=${refname##refs/tags/}
		if [ "$allowunannotated" != "true" ]; then
			echo "*** The un-annotated tag, $short_refname, is not allowed in this repository" >&2
			echo "*** Use 'git tag [ -a | -s ]' for tags you want to propagate." >&2
			exit 1
		fi
		;;
	refs/tags/*,delete)
		# delete tag
		if [ "$allowdeletetag" != "true" ]; then
			echo "*** Deleting a tag is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/tags/*,tag)
		# annotated tag
		if [ "$allowmodifytag" != "true" ] && git rev-parse $refname > /dev/null 2>&1
		then
			echo "*** Tag '$refname' already exists." >&2
			echo "*** Modifying a tag is not allowed in this repository." >&2
			exit 1
		fi
		;;
	refs/heads/*,commit)
		# branch
		if [ "$oldrev" = "$zero" -a "$denycreatebranch" = "true" ]; then
			echo "*** Creating a branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/heads/*,delete)
		# delete branch
		if [ "$allowdeletebranch" != "true" ]; then
			echo "*** Deleting a branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/remotes/*,commit)
		# tracking branch
		;;
	refs/remotes/*,delete)
		# delete tracking branch
		if [ "$allowdeletebranch" != "true" ]; then
			echo "*** Deleting a tracking branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	*)
		# Anything else (is there anything else?)
		echo "*** Update hook: unknown type of update to ref $refname of type $newrev_type" >&2
		exit 1
		;;
esac

# --- Finished
exit 0
````

## File: DevAtlas/.git/info/exclude
````
# git ls-files --others --exclude-from=.git/info/exclude
# Lines that start with '#' are comments.
# For a project mostly in C, the following would be a good set of
# exclude patterns (uncomment them if you want to use them):
# *.[oa]
# *~
````

## File: DevAtlas/.git/info/refs
````
f3c46acfd591212f6fe139c57ac0f03ff9f7727b	refs/heads/main
b452ec8260d938eeb8a7e8c7970fac3757aad920	refs/remotes/origin/HEAD
b452ec8260d938eeb8a7e8c7970fac3757aad920	refs/remotes/origin/main
````

## File: DevAtlas/.git/objects/info/commit-graphs/commit-graph-chain
````
f8c3f59f0738b0388be337800df505d11671dfcc
c87f3e1c877ca4dacea23b947799849d1121ecde
9cf0062951a85be14cae78fa544dc960c3c77a63
````

## File: DevAtlas/.git/objects/info/packs
````
P pack-2133c78bc0c07a544affbc1940de3ccc526614ac.pack
````

## File: DevAtlas/.git/refs/heads/main
````
8c62655638d463abf7fb8a368ea8fa8898920b79
````

## File: DevAtlas/.git/refs/remotes/origin/HEAD
````
ref: refs/remotes/origin/main
````

## File: DevAtlas/.git/refs/remotes/origin/main
````
f63d919b2d3972353517db02c0cbc9ab6daea198
````

## File: DevAtlas/.git/COMMIT_EDITMSG
````
docs(vue): add 16-navigation.md
````

## File: DevAtlas/.git/config
````
[core]
	repositoryformatversion = 0
	filemode = false
	bare = false
	logallrefupdates = true
	symlinks = false
	ignorecase = true
[remote "origin"]
	url = https://github.com/Niyaa1786/DevAtlas.git
	fetch = +refs/heads/*:refs/remotes/origin/*
[branch "main"]
	remote = origin
	merge = refs/heads/main
	vscode-merge-base = origin/main
````

## File: DevAtlas/.git/description
````
Unnamed repository; edit this file 'description' to name the repository.
````

## File: DevAtlas/.git/FETCH_HEAD
````
f63d919b2d3972353517db02c0cbc9ab6daea198		branch 'main' of https://github.com/Niyaa1786/DevAtlas
````

## File: DevAtlas/.git/HEAD
````
ref: refs/heads/main
````

## File: DevAtlas/.git/ORIG_HEAD
````
f63d919b2d3972353517db02c0cbc9ab6daea198
````

## File: DevAtlas/src/components/ui/accordion/Accordion.vue
````vue
<script setup lang="ts">
import type { AccordionRootEmits, AccordionRootProps } from "reka-ui"
import {
  AccordionRoot,
  useForwardPropsEmits,
} from "reka-ui"

const props = defineProps<AccordionRootProps>()
const emits = defineEmits<AccordionRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <AccordionRoot v-slot="slotProps" data-slot="accordion" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </AccordionRoot>
</template>
````

## File: DevAtlas/src/components/ui/accordion/AccordionContent.vue
````vue
<script setup lang="ts">
import type { AccordionContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { AccordionContent } from "reka-ui"

const props = defineProps<AccordionContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionContent
    data-slot="accordion-content"
    v-bind="delegatedProps"
    class="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
  >
    <div :class="cn('pt-0 pb-4', props.class)">
      <slot />
    </div>
  </AccordionContent>
</template>
````

## File: DevAtlas/src/components/ui/accordion/AccordionItem.vue
````vue
<script setup lang="ts">
import type { AccordionItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { AccordionItem, useForwardProps } from "reka-ui"

const props = defineProps<AccordionItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <AccordionItem
    v-slot="slotProps"
    data-slot="accordion-item"
    v-bind="forwardedProps"
    :class="cn('border-b last:border-b-0', props.class)"
  >
    <slot v-bind="slotProps" />
  </AccordionItem>
</template>
````

## File: DevAtlas/src/components/ui/accordion/AccordionTrigger.vue
````vue
<script setup lang="ts">
import type { AccordionTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronDown } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  AccordionHeader,
  AccordionTrigger,
} from "reka-ui"

const props = defineProps<AccordionTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      data-slot="accordion-trigger"
      v-bind="delegatedProps"
      :class="
        cn(
          'focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
          props.class,
        )
      "
    >
      <slot />
      <slot name="icon">
        <ChevronDown
          class="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200"
        />
      </slot>
    </AccordionTrigger>
  </AccordionHeader>
</template>
````

## File: DevAtlas/src/components/ui/accordion/index.ts
````typescript
export { default as Accordion } from "./Accordion.vue"
export { default as AccordionContent } from "./AccordionContent.vue"
export { default as AccordionItem } from "./AccordionItem.vue"
export { default as AccordionTrigger } from "./AccordionTrigger.vue"
````

## File: DevAtlas/src/components/ui/alert/Alert.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { AlertVariants } from "."
import { cn } from "cn"
import { alertVariants } from "."

const props = defineProps<{
  class?: HTMLAttributes["class"]
  variant?: AlertVariants["variant"]
}>()
</script>

<template>
  <div
    data-slot="alert"
    :class="cn(alertVariants({ variant }), props.class)"
    role="alert"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/alert/AlertDescription.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="alert-description"
    :class="cn('text-muted-foreground col-start-2 text-sm [&_p]:leading-relaxed', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/alert/AlertTitle.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="alert-title"
    :class="cn('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/alert/index.ts
````typescript
import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Alert } from "./Alert.vue"
export { default as AlertDescription } from "./AlertDescription.vue"
export { default as AlertTitle } from "./AlertTitle.vue"

export const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>
````

## File: DevAtlas/src/components/ui/badge/Badge.vue
````vue
<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { BadgeVariants } from "."
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Primitive } from "reka-ui"
import { badgeVariants } from "."

const props = defineProps<PrimitiveProps & {
  variant?: BadgeVariants["variant"]
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Primitive
    data-slot="badge"
    :class="cn(badgeVariants({ variant }), props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </Primitive>
</template>
````

## File: DevAtlas/src/components/ui/badge/index.ts
````typescript
import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Badge } from "./Badge.vue"

export const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
         "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>
````

## File: DevAtlas/src/components/ui/button/Button.vue
````vue
<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "."
import { cn } from "cn"
import { Primitive } from "reka-ui"
import { buttonVariants } from "."

interface Props extends PrimitiveProps {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
})
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <slot />
  </Primitive>
</template>
````

## File: DevAtlas/src/components/ui/button/index.ts
````typescript
import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Button } from "./Button.vue"

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        "default": "h-9 px-4 py-2 has-[>svg]:px-3",
        "xs": "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        "sm": "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        "lg": "h-10 rounded-md px-6 has-[>svg]:px-4",
        "icon": "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
````

## File: DevAtlas/src/components/ui/card/Card.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card"
    :class="
      cn(
        'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/card/CardAction.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card-action"
    :class="cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/card/CardContent.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card-content"
    :class="cn('px-6', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/card/CardDescription.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-slot="card-description"
    :class="cn('text-muted-foreground text-sm', props.class)"
  >
    <slot />
  </p>
</template>
````

## File: DevAtlas/src/components/ui/card/CardFooter.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card-footer"
    :class="cn('flex items-center px-6 [.border-t]:pt-6', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/card/CardHeader.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card-header"
    :class="cn('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/card/CardTitle.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <h3
    data-slot="card-title"
    :class="cn('leading-none font-semibold', props.class)"
  >
    <slot />
  </h3>
</template>
````

## File: DevAtlas/src/components/ui/card/index.ts
````typescript
export { default as Card } from "./Card.vue"
export { default as CardAction } from "./CardAction.vue"
export { default as CardContent } from "./CardContent.vue"
export { default as CardDescription } from "./CardDescription.vue"
export { default as CardFooter } from "./CardFooter.vue"
export { default as CardHeader } from "./CardHeader.vue"
export { default as CardTitle } from "./CardTitle.vue"
````

## File: DevAtlas/src/components/ui/collapsible/Collapsible.vue
````vue
<script setup lang="ts">
import type { CollapsibleRootEmits, CollapsibleRootProps } from "reka-ui"
import { CollapsibleRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<CollapsibleRootProps>()
const emits = defineEmits<CollapsibleRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <CollapsibleRoot
    v-slot="slotProps"
    data-slot="collapsible"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </CollapsibleRoot>
</template>
````

## File: DevAtlas/src/components/ui/collapsible/CollapsibleContent.vue
````vue
<script setup lang="ts">
import type { CollapsibleContentProps } from "reka-ui"
import { CollapsibleContent } from "reka-ui"

const props = defineProps<CollapsibleContentProps>()
</script>

<template>
  <CollapsibleContent
    data-slot="collapsible-content"
    v-bind="props"
  >
    <slot />
  </CollapsibleContent>
</template>
````

## File: DevAtlas/src/components/ui/collapsible/CollapsibleTrigger.vue
````vue
<script setup lang="ts">
import type { CollapsibleTriggerProps } from "reka-ui"
import { CollapsibleTrigger } from "reka-ui"

const props = defineProps<CollapsibleTriggerProps>()
</script>

<template>
  <CollapsibleTrigger
    data-slot="collapsible-trigger"
    v-bind="props"
  >
    <slot />
  </CollapsibleTrigger>
</template>
````

## File: DevAtlas/src/components/ui/collapsible/index.ts
````typescript
export { default as Collapsible } from "./Collapsible.vue"
export { default as CollapsibleContent } from "./CollapsibleContent.vue"
export { default as CollapsibleTrigger } from "./CollapsibleTrigger.vue"
````

## File: DevAtlas/src/components/ui/command/Command.vue
````vue
<script setup lang="ts">
import type { ListboxRootEmits, ListboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ListboxRoot, useFilter, useForwardPropsEmits } from "reka-ui"
import { reactive, ref, watch } from "vue"
import { provideCommandContext } from "."

const props = withDefaults(defineProps<ListboxRootProps & { class?: HTMLAttributes["class"] }>(), {
  modelValue: "",
  highlightOnHover: true,
})

const emits = defineEmits<ListboxRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)

const allItems = ref<Map<string, string>>(new Map())
const allGroups = ref<Map<string, Set<string>>>(new Map())

const { contains } = useFilter({ sensitivity: "base" })
const filterState = reactive({
  search: "",
  filtered: {
    /** The count of all visible items. */
    count: 0,
    /** Map from visible item id to its search score. */
    items: new Map() as Map<string, number>,
    /** Set of groups with at least one visible item. */
    groups: new Set() as Set<string>,
  },
})

function filterItems() {
  if (!filterState.search) {
    filterState.filtered.count = allItems.value.size
    // Do nothing, each item will know to show itself because search is empty
    return
  }

  // Reset the groups
  filterState.filtered.groups = new Set()
  let itemCount = 0

  // Check which items should be included
  for (const [id, value] of allItems.value) {
    const score = contains(value, filterState.search)
    filterState.filtered.items.set(id, score ? 1 : 0)
    if (score)
      itemCount++
  }

  // Check which groups have at least 1 item shown
  for (const [groupId, group] of allGroups.value) {
    for (const itemId of group) {
      if (filterState.filtered.items.get(itemId)! > 0) {
        filterState.filtered.groups.add(groupId)
        break
      }
    }
  }

  filterState.filtered.count = itemCount
}

watch(() => filterState.search, () => {
  filterItems()
})

provideCommandContext({
  allItems,
  allGroups,
  filterState,
})
</script>

<template>
  <ListboxRoot
    data-slot="command"
    v-bind="forwarded"
    :class="cn('bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md', props.class)"
  >
    <slot />
  </ListboxRoot>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandDialog.vue
````vue
<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from "reka-ui"
import { useForwardPropsEmits } from "reka-ui"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import Command from "./Command.vue"

const props = withDefaults(defineProps<DialogRootProps & {
  title?: string
  description?: string
}>(), {
  title: "Command Palette",
  description: "Search for a command to run...",
})
const emits = defineEmits<DialogRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <Dialog v-slot="slotProps" v-bind="forwarded">
    <DialogContent class="overflow-hidden p-0 ">
      <DialogHeader class="sr-only">
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
      </DialogHeader>
      <Command>
        <slot v-bind="slotProps" />
      </Command>
    </DialogContent>
  </Dialog>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandEmpty.vue
````vue
<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Primitive } from "reka-ui"
import { computed } from "vue"
import { useCommand } from "."

const props = defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const { filterState } = useCommand()
const isRender = computed(() => !!filterState.search && filterState.filtered.count === 0,
)
</script>

<template>
  <Primitive
    v-if="isRender"
    data-slot="command-empty"
    v-bind="delegatedProps" :class="cn('py-6 text-center text-sm', props.class)"
  >
    <slot />
  </Primitive>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandGroup.vue
````vue
<script setup lang="ts">
import type { ListboxGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ListboxGroup, ListboxGroupLabel, useId } from "reka-ui"
import { computed, onMounted, onUnmounted } from "vue"
import { provideCommandGroupContext, useCommand } from "."

const props = defineProps<ListboxGroupProps & {
  class?: HTMLAttributes["class"]
  heading?: string
}>()

const delegatedProps = reactiveOmit(props, "class")

const { allGroups, filterState } = useCommand()
const id = useId()

const isRender = computed(() => !filterState.search ? true : filterState.filtered.groups.has(id))

provideCommandGroupContext({ id })
onMounted(() => {
  if (!allGroups.value.has(id))
    allGroups.value.set(id, new Set())
})
onUnmounted(() => {
  allGroups.value.delete(id)
})
</script>

<template>
  <ListboxGroup
    v-bind="delegatedProps"
    :id="id"
    data-slot="command-group"
    :class="cn('text-foreground overflow-hidden p-1', props.class)"
    :hidden="isRender ? undefined : true"
  >
    <ListboxGroupLabel v-if="heading" data-slot="command-group-heading" class="px-2 py-1.5 text-xs font-medium text-muted-foreground">
      {{ heading }}
    </ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandInput.vue
````vue
<script setup lang="ts">
import type { ListboxFilterProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Search } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ListboxFilter, useForwardProps } from "reka-ui"
import { useCommand } from "."

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ListboxFilterProps & {
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)

const { filterState } = useCommand()
</script>

<template>
  <div
    data-slot="command-input-wrapper"
    class="flex h-9 items-center gap-2 border-b px-3"
  >
    <Search class="size-4 shrink-0 opacity-50" />
    <ListboxFilter
      v-bind="{ ...forwardedProps, ...$attrs }"
      v-model="filterState.search"
      data-slot="command-input"
      auto-focus
      :class="cn('placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50', props.class)"
    />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandItem.vue
````vue
<script setup lang="ts">
import type { ListboxItemEmits, ListboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit, useCurrentElement } from "@vueuse/core"
import { cn } from "cn"
import { ListboxItem, useForwardPropsEmits, useId } from "reka-ui"
import { computed, onMounted, onUnmounted, ref } from "vue"
import { useCommand, useCommandGroup } from "."

const props = defineProps<ListboxItemProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<ListboxItemEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)

const id = useId()
const { filterState, allItems, allGroups } = useCommand()
const groupContext = useCommandGroup()

const isRender = computed(() => {
  if (!filterState.search) {
    return true
  }
  else {
    const filteredCurrentItem = filterState.filtered.items.get(id)
    // If the filtered items is undefined means not in the all times map yet
    // Do the first render to add into the map
    if (filteredCurrentItem === undefined) {
      return true
    }

    // Check with filter
    return filteredCurrentItem > 0
  }
})

const itemRef = ref()
const currentElement = useCurrentElement(itemRef)
onMounted(() => {
  if (!(currentElement.value instanceof HTMLElement))
    return

  // textValue to perform filter
  allItems.value.set(id, currentElement.value.textContent ?? (props.value?.toString() ?? ""))

  const groupId = groupContext?.id
  if (groupId) {
    if (!allGroups.value.has(groupId)) {
      allGroups.value.set(groupId, new Set([id]))
    }
    else {
      allGroups.value.get(groupId)?.add(id)
    }
  }
})
onUnmounted(() => {
  allItems.value.delete(id)
})
</script>

<template>
  <ListboxItem
    v-if="isRender"
    v-bind="forwarded"
    :id="id"
    ref="itemRef"
    data-slot="command-item"
    :class="cn(`data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`, props.class)"
    @select="() => {
      filterState.search = ''
    }"
  >
    <slot />
  </ListboxItem>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandList.vue
````vue
<script setup lang="ts">
import type { ListboxContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ListboxContent, useForwardProps } from "reka-ui"

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ListboxContent
    data-slot="command-list"
    v-bind="forwarded"
    :class="cn('max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto', props.class)"
  >
    <div role="presentation">
      <slot />
    </div>
  </ListboxContent>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandSeparator.vue
````vue
<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Separator } from "reka-ui"

const props = defineProps<SeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Separator
    data-slot="command-separator"
    v-bind="delegatedProps"
    :class="cn('bg-border -mx-1 h-px', props.class)"
  >
    <slot />
  </Separator>
</template>
````

## File: DevAtlas/src/components/ui/command/CommandShortcut.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-slot="command-shortcut"
    :class="cn('text-muted-foreground ml-auto text-xs tracking-widest', props.class)"
  >
    <slot />
  </span>
</template>
````

## File: DevAtlas/src/components/ui/command/index.ts
````typescript
import type { Ref } from "vue"
import { createContext } from "reka-ui"

export { default as Command } from "./Command.vue"
export { default as CommandDialog } from "./CommandDialog.vue"
export { default as CommandEmpty } from "./CommandEmpty.vue"
export { default as CommandGroup } from "./CommandGroup.vue"
export { default as CommandInput } from "./CommandInput.vue"
export { default as CommandItem } from "./CommandItem.vue"
export { default as CommandList } from "./CommandList.vue"
export { default as CommandSeparator } from "./CommandSeparator.vue"
export { default as CommandShortcut } from "./CommandShortcut.vue"

export const [useCommand, provideCommandContext] = createContext<{
  allItems: Ref<Map<string, string>>
  allGroups: Ref<Map<string, Set<string>>>
  filterState: {
    search: string
    filtered: { count: number, items: Map<string, number>, groups: Set<string> }
  }
}>("Command")

export const [useCommandGroup, provideCommandGroupContext] = createContext<{
  id?: string
}>("CommandGroup")
````

## File: DevAtlas/src/components/ui/dialog/Dialog.vue
````vue
<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from "reka-ui"
import { DialogRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<DialogRootProps>()
const emits = defineEmits<DialogRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DialogRoot
    v-slot="slotProps"
    data-slot="dialog"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </DialogRoot>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogClose.vue
````vue
<script setup lang="ts">
import type { DialogCloseProps } from "reka-ui"
import { DialogClose } from "reka-ui"

const props = defineProps<DialogCloseProps>()
</script>

<template>
  <DialogClose
    data-slot="dialog-close"
    v-bind="props"
  >
    <slot />
  </DialogClose>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogContent.vue
````vue
<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"
import DialogOverlay from "./DialogOverlay.vue"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & { class?: HTMLAttributes["class"], showCloseButton?: boolean }>(), {
  showCloseButton: true,
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay />
    <DialogContent
      data-slot="dialog-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg',
          props.class,
        )"
    >
      <slot />

      <DialogClose
        v-if="showCloseButton"
        data-slot="dialog-close"
        class="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
      >
        <X />
        <span class="sr-only">Close</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogDescription.vue
````vue
<script setup lang="ts">
import type { DialogDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogDescription, useForwardProps } from "reka-ui"

const props = defineProps<DialogDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DialogDescription
    data-slot="dialog-description"
    v-bind="forwardedProps"
    :class="cn('text-muted-foreground text-sm', props.class)"
  >
    <slot />
  </DialogDescription>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogFooter.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { DialogClose } from "reka-ui"
import { Button } from '@/components/ui/button'

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  showCloseButton?: boolean
}>(), {
  showCloseButton: false,
})
</script>

<template>
  <div
    data-slot="dialog-footer"
    :class="cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', props.class)"
  >
    <slot />
    <DialogClose v-if="showCloseButton" as-child>
      <Button variant="outline">
        Close
      </Button>
    </DialogClose>
  </div>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogHeader.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="dialog-header"
    :class="cn('flex flex-col gap-2 text-center sm:text-left', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogOverlay.vue
````vue
<script setup lang="ts">
import type { DialogOverlayProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogOverlay } from "reka-ui"

const props = defineProps<DialogOverlayProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogOverlay
    data-slot="dialog-overlay"
    v-bind="delegatedProps"
    :class="cn('data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80', props.class)"
  >
    <slot />
  </DialogOverlay>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogScrollContent.vue
````vue
<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<DialogContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      class="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
    >
      <DialogContent
        :class="
          cn(
            'relative z-50 grid w-full max-w-lg my-8 gap-4 border border-border bg-background p-6 shadow-lg duration-200 sm:rounded-lg md:w-full',
            props.class,
          )
        "
        v-bind="{ ...$attrs, ...forwarded }"
        @pointer-down-outside="(event) => {
          const originalEvent = event.detail.originalEvent;
          const target = originalEvent.target as HTMLElement;
          if (originalEvent.offsetX > target.clientWidth || originalEvent.offsetY > target.clientHeight) {
            event.preventDefault();
          }
        }"
      >
        <slot />

        <DialogClose
          class="absolute top-4 right-4 p-0.5 transition-colors rounded-md hover:bg-secondary"
        >
          <X class="w-4 h-4" />
          <span class="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </DialogOverlay>
  </DialogPortal>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogTitle.vue
````vue
<script setup lang="ts">
import type { DialogTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogTitle, useForwardProps } from "reka-ui"

const props = defineProps<DialogTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DialogTitle
    data-slot="dialog-title"
    v-bind="forwardedProps"
    :class="cn('text-lg leading-none font-semibold', props.class)"
  >
    <slot />
  </DialogTitle>
</template>
````

## File: DevAtlas/src/components/ui/dialog/DialogTrigger.vue
````vue
<script setup lang="ts">
import type { DialogTriggerProps } from "reka-ui"
import { DialogTrigger } from "reka-ui"

const props = defineProps<DialogTriggerProps>()
</script>

<template>
  <DialogTrigger
    data-slot="dialog-trigger"
    v-bind="props"
  >
    <slot />
  </DialogTrigger>
</template>
````

## File: DevAtlas/src/components/ui/dialog/index.ts
````typescript
export { default as Dialog } from "./Dialog.vue"
export { default as DialogClose } from "./DialogClose.vue"
export { default as DialogContent } from "./DialogContent.vue"
export { default as DialogDescription } from "./DialogDescription.vue"
export { default as DialogFooter } from "./DialogFooter.vue"
export { default as DialogHeader } from "./DialogHeader.vue"
export { default as DialogOverlay } from "./DialogOverlay.vue"
export { default as DialogScrollContent } from "./DialogScrollContent.vue"
export { default as DialogTitle } from "./DialogTitle.vue"
export { default as DialogTrigger } from "./DialogTrigger.vue"
````

## File: DevAtlas/src/components/ui/radio-group/index.ts
````typescript
export { default as RadioGroup } from "./RadioGroup.vue"
export { default as RadioGroupItem } from "./RadioGroupItem.vue"
````

## File: DevAtlas/src/components/ui/radio-group/RadioGroup.vue
````vue
<script setup lang="ts">
import type { RadioGroupRootEmits, RadioGroupRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { RadioGroupRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<RadioGroupRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<RadioGroupRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <RadioGroupRoot
    v-slot="slotProps"
    data-slot="radio-group"
    :class="cn('grid gap-3', props.class)"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </RadioGroupRoot>
</template>
````

## File: DevAtlas/src/components/ui/radio-group/RadioGroupItem.vue
````vue
<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { CircleIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardProps,
} from "reka-ui"

const props = defineProps<RadioGroupItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RadioGroupItem
    data-slot="radio-group-item"
    v-bind="forwardedProps"
    :class="
      cn(
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50',
        props.class,
      )
    "
  >
    <RadioGroupIndicator
      data-slot="radio-group-indicator"
      class="relative flex items-center justify-center"
    >
      <slot>
        <CircleIcon class="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </slot>
    </RadioGroupIndicator>
  </RadioGroupItem>
</template>
````

## File: DevAtlas/src/components/ui/scroll-area/index.ts
````typescript
export { default as ScrollArea } from "./ScrollArea.vue"
export { default as ScrollBar } from "./ScrollBar.vue"
````

## File: DevAtlas/src/components/ui/scroll-area/ScrollArea.vue
````vue
<script setup lang="ts">
import type { ScrollAreaRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  ScrollAreaCorner,
  ScrollAreaRoot,
  ScrollAreaViewport,
} from "reka-ui"
import ScrollBar from "./ScrollBar.vue"

const props = defineProps<ScrollAreaRootProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ScrollAreaRoot
    data-slot="scroll-area"
    v-bind="delegatedProps"
    :class="cn('relative', props.class)"
  >
    <ScrollAreaViewport
      data-slot="scroll-area-viewport"
      class="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-3 focus-visible:outline-1"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollBar />
    <ScrollAreaCorner />
  </ScrollAreaRoot>
</template>
````

## File: DevAtlas/src/components/ui/scroll-area/ScrollBar.vue
````vue
<script setup lang="ts">
import type { ScrollAreaScrollbarProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ScrollAreaScrollbar, ScrollAreaThumb } from "reka-ui"

const props = withDefaults(defineProps<ScrollAreaScrollbarProps & { class?: HTMLAttributes["class"] }>(), {
  orientation: "vertical",
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ScrollAreaScrollbar
    data-slot="scroll-area-scrollbar"
    v-bind="delegatedProps"
    :class="
      cn('flex touch-none p-px transition-colors select-none',
         orientation === 'vertical'
           && 'h-full w-2.5 border-l border-l-transparent',
         orientation === 'horizontal'
           && 'h-2.5 flex-col border-t border-t-transparent',
         props.class)"
  >
    <ScrollAreaThumb
      data-slot="scroll-area-thumb"
      class="bg-border relative flex-1 rounded-full"
    />
  </ScrollAreaScrollbar>
</template>
````

## File: DevAtlas/src/components/ui/sheet/index.ts
````typescript
export { default as Sheet } from "./Sheet.vue"
export { default as SheetClose } from "./SheetClose.vue"
export { default as SheetContent } from "./SheetContent.vue"
export { default as SheetDescription } from "./SheetDescription.vue"
export { default as SheetFooter } from "./SheetFooter.vue"
export { default as SheetHeader } from "./SheetHeader.vue"
export { default as SheetTitle } from "./SheetTitle.vue"
export { default as SheetTrigger } from "./SheetTrigger.vue"
````

## File: DevAtlas/src/components/ui/sheet/Sheet.vue
````vue
<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from "reka-ui"
import { DialogRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<DialogRootProps>()
const emits = defineEmits<DialogRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DialogRoot
    v-slot="slotProps"
    data-slot="sheet"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </DialogRoot>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetClose.vue
````vue
<script setup lang="ts">
import type { DialogCloseProps } from "reka-ui"
import { DialogClose } from "reka-ui"

const props = defineProps<DialogCloseProps>()
</script>

<template>
  <DialogClose
    data-slot="sheet-close"
    v-bind="props"
  >
    <slot />
  </DialogClose>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetContent.vue
````vue
<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"
import SheetOverlay from "./SheetOverlay.vue"

interface SheetContentProps extends DialogContentProps {
  class?: HTMLAttributes["class"]
  side?: "top" | "right" | "bottom" | "left"
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SheetContentProps>(), {
  side: "right",
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "side")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <SheetOverlay />
    <DialogContent
      data-slot="sheet-content"
      :class="cn(
        'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
        side === 'right'
          && 'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm',
        side === 'left'
          && 'data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm',
        side === 'top'
          && 'data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b',
        side === 'bottom'
          && 'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t',
        props.class)"
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />

      <DialogClose
        class="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none"
      >
        <X class="size-4" />
        <span class="sr-only">Close</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetDescription.vue
````vue
<script setup lang="ts">
import type { DialogDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogDescription } from "reka-ui"

const props = defineProps<DialogDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogDescription
    data-slot="sheet-description"
    :class="cn('text-muted-foreground text-sm', props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </DialogDescription>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetFooter.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="sheet-footer"
    :class="cn('mt-auto flex flex-col gap-2 p-4', props.class)
    "
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetHeader.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="sheet-header"
    :class="cn('flex flex-col gap-1.5 p-4', props.class)"
  >
    <slot />
  </div>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetOverlay.vue
````vue
<script setup lang="ts">
import type { DialogOverlayProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogOverlay } from "reka-ui"

const props = defineProps<DialogOverlayProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogOverlay
    data-slot="sheet-overlay"
    :class="cn('data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80', props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </DialogOverlay>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetTitle.vue
````vue
<script setup lang="ts">
import type { DialogTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogTitle } from "reka-ui"

const props = defineProps<DialogTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogTitle
    data-slot="sheet-title"
    :class="cn('text-foreground font-semibold', props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </DialogTitle>
</template>
````

## File: DevAtlas/src/components/ui/sheet/SheetTrigger.vue
````vue
<script setup lang="ts">
import type { DialogTriggerProps } from "reka-ui"
import { DialogTrigger } from "reka-ui"

const props = defineProps<DialogTriggerProps>()
</script>

<template>
  <DialogTrigger
    data-slot="sheet-trigger"
    v-bind="props"
  >
    <slot />
  </DialogTrigger>
</template>
````

## File: DevAtlas/src/components/ui/sonner/index.ts
````typescript
export { default as Toaster } from "./Sonner.vue"
````

## File: DevAtlas/src/components/ui/sonner/Sonner.vue
````vue
<script lang="ts" setup>
import type { ToasterProps } from "vue-sonner"
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@lucide/vue"
import { cn } from "cn"
import { Toaster as Sonner } from "vue-sonner"

const props = defineProps<ToasterProps>()
</script>

<template>
  <Sonner
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'var(--popover)',
      '--normal-text': 'var(--popover-foreground)',
      '--normal-border': 'var(--border)',
      '--border-radius': 'var(--radius)',
    }"
    v-bind="props"
  >
    <template #success-icon>
      <CircleCheckIcon class="size-4" />
    </template>
    <template #info-icon>
      <InfoIcon class="size-4" />
    </template>
    <template #warning-icon>
      <TriangleAlertIcon class="size-4" />
    </template>
    <template #error-icon>
      <OctagonXIcon class="size-4" />
    </template>
    <template #loading-icon>
      <div>
        <Loader2Icon class="size-4 animate-spin" />
      </div>
    </template>
    <template #close-icon>
      <XIcon class="size-4" />
    </template>
  </Sonner>
</template>
````

## File: DevAtlas/src/components/ui/table/index.ts
````typescript
export { default as Table } from "./Table.vue"
export { default as TableBody } from "./TableBody.vue"
export { default as TableCaption } from "./TableCaption.vue"
export { default as TableCell } from "./TableCell.vue"
export { default as TableEmpty } from "./TableEmpty.vue"
export { default as TableFooter } from "./TableFooter.vue"
export { default as TableHead } from "./TableHead.vue"
export { default as TableHeader } from "./TableHeader.vue"
export { default as TableRow } from "./TableRow.vue"
````

## File: DevAtlas/src/components/ui/table/Table.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div data-slot="table-container" class="relative w-full overflow-auto">
    <table data-slot="table" :class="cn('w-full caption-bottom text-sm', props.class)">
      <slot />
    </table>
  </div>
</template>
````

## File: DevAtlas/src/components/ui/table/TableBody.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tbody
    data-slot="table-body"
    :class="cn('[&_tr:last-child]:border-0', props.class)"
  >
    <slot />
  </tbody>
</template>
````

## File: DevAtlas/src/components/ui/table/TableCaption.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <caption
    data-slot="table-caption"
    :class="cn('text-muted-foreground mt-4 text-sm', props.class)"
  >
    <slot />
  </caption>
</template>
````

## File: DevAtlas/src/components/ui/table/TableCell.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <td
    data-slot="table-cell"
    :class="
      cn(
        'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 *:[[role=checkbox]]:translate-y-0.5',
        props.class,
      )
    "
  >
    <slot />
  </td>
</template>
````

## File: DevAtlas/src/components/ui/table/TableEmpty.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import TableCell from "./TableCell.vue"
import TableRow from "./TableRow.vue"

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  colspan?: number
}>(), {
  colspan: 1,
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <TableRow>
    <TableCell
      :class="
        cn(
          'p-4 whitespace-nowrap align-middle text-sm text-foreground',
          props.class,
        )
      "
      v-bind="delegatedProps"
    >
      <div class="flex items-center justify-center py-10">
        <slot />
      </div>
    </TableCell>
  </TableRow>
</template>
````

## File: DevAtlas/src/components/ui/table/TableFooter.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tfoot
    data-slot="table-footer"
    :class="cn('bg-muted/50 border-t font-medium [&>tr]:last:border-b-0', props.class)"
  >
    <slot />
  </tfoot>
</template>
````

## File: DevAtlas/src/components/ui/table/TableHead.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <th
    data-slot="table-head"
    :class="cn('text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 *:[[role=checkbox]]:translate-y-0.5', props.class)"
  >
    <slot />
  </th>
</template>
````

## File: DevAtlas/src/components/ui/table/TableHeader.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <thead
    data-slot="table-header"
    :class="cn('[&_tr]:border-b', props.class)"
  >
    <slot />
  </thead>
</template>
````

## File: DevAtlas/src/components/ui/table/TableRow.vue
````vue
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tr
    data-slot="table-row"
    :class="cn('hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors', props.class)"
  >
    <slot />
  </tr>
</template>
````

## File: DevAtlas/src/components/ui/tabs/index.ts
````typescript
export { default as Tabs } from "./Tabs.vue"
export { default as TabsContent } from "./TabsContent.vue"
export { default as TabsList } from "./TabsList.vue"
export { default as TabsTrigger } from "./TabsTrigger.vue"
````

## File: DevAtlas/src/components/ui/tabs/Tabs.vue
````vue
<script setup lang="ts">
import type { TabsRootEmits, TabsRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<TabsRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TabsRootEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TabsRoot
    v-slot="slotProps"
    data-slot="tabs"
    v-bind="forwarded"
    :class="cn('flex flex-col gap-2', props.class)"
  >
    <slot v-bind="slotProps" />
  </TabsRoot>
</template>
````

## File: DevAtlas/src/components/ui/tabs/TabsContent.vue
````vue
<script setup lang="ts">
import type { TabsContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsContent } from "reka-ui"

const props = defineProps<TabsContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <TabsContent
    data-slot="tabs-content"
    :class="cn('flex-1 outline-none', props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </TabsContent>
</template>
````

## File: DevAtlas/src/components/ui/tabs/TabsList.vue
````vue
<script setup lang="ts">
import type { TabsListProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsList } from "reka-ui"

const props = defineProps<TabsListProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <TabsList
    data-slot="tabs-list"
    v-bind="delegatedProps"
    :class="cn(
      'bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-0.75',
      props.class,
    )"
  >
    <slot />
  </TabsList>
</template>
````

## File: DevAtlas/src/components/ui/tabs/TabsTrigger.vue
````vue
<script setup lang="ts">
import type { TabsTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsTrigger, useForwardProps } from "reka-ui"

const props = defineProps<TabsTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    :class="cn(
      `data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-3 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot />
  </TabsTrigger>
</template>
````

## File: DevAtlas/src/components/ui/tooltip/index.ts
````typescript
export { default as Tooltip } from "./Tooltip.vue"
export { default as TooltipContent } from "./TooltipContent.vue"
export { default as TooltipProvider } from "./TooltipProvider.vue"
export { default as TooltipTrigger } from "./TooltipTrigger.vue"
````

## File: DevAtlas/src/components/ui/tooltip/Tooltip.vue
````vue
<script setup lang="ts">
import type { TooltipRootEmits, TooltipRootProps } from "reka-ui"
import { TooltipRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<TooltipRootProps>()
const emits = defineEmits<TooltipRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <TooltipRoot
    v-slot="slotProps"
    data-slot="tooltip"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </TooltipRoot>
</template>
````

## File: DevAtlas/src/components/ui/tooltip/TooltipContent.vue
````vue
<script setup lang="ts">
import type { TooltipContentEmits, TooltipContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TooltipArrow, TooltipContent, TooltipPortal, useForwardPropsEmits } from "reka-ui"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TooltipContentProps & { class?: HTMLAttributes["class"] }>(), {
  sideOffset: 4,
})

const emits = defineEmits<TooltipContentEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      data-slot="tooltip-content"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="cn('bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance', props.class)"
    >
      <slot />

      <TooltipArrow class="bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-xs" />
    </TooltipContent>
  </TooltipPortal>
</template>
````

## File: DevAtlas/src/components/ui/tooltip/TooltipProvider.vue
````vue
<script setup lang="ts">
import type { TooltipProviderProps } from "reka-ui"
import { TooltipProvider } from "reka-ui"

const props = withDefaults(defineProps<TooltipProviderProps>(), {
  delayDuration: 0,
})
</script>

<template>
  <TooltipProvider v-bind="props">
    <slot />
  </TooltipProvider>
</template>
````

## File: DevAtlas/src/components/ui/tooltip/TooltipTrigger.vue
````vue
<script setup lang="ts">
import type { TooltipTriggerProps } from "reka-ui"
import { TooltipTrigger } from "reka-ui"

const props = defineProps<TooltipTriggerProps>()
</script>

<template>
  <TooltipTrigger
    data-slot="tooltip-trigger"
    v-bind="props"
  >
    <slot />
  </TooltipTrigger>
</template>
````

## File: DevAtlas/src/components/CodeBlock.vue
````vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useClipboard } from '@vueuse/core'
import { Check, Copy } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getLangLabel, highlightCode } from '@/lib/shiki'

const props = withDefaults(
  defineProps<{
    code: string
    lang?: string
    title?: string
    highlightPlaceholders?: boolean
    isDiagram?: boolean
  }>(),
  {
    lang: 'text',
    title: undefined,
    highlightPlaceholders: false,
    isDiagram: false,
  },
)

const { copy, copied, isSupported } = useClipboard({
  source: () => props.code,
  copiedDuring: 1500,
})

const highlightedHtml = ref<string>('')
let renderToken = 0

const headerLabel = computed(() => props.title ?? getLangLabel(props.lang, props.isDiagram))

function escapeFallback(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const fallbackHtml = computed(
  () => `<pre class="shiki"><code>${escapeFallback(props.code.replace(/\n$/, ''))}</code></pre>`,
)

watch(
  () => [props.code, props.lang, props.highlightPlaceholders, props.isDiagram] as const,
  async ([code, lang, highlightPlaceholders, isDiagram]) => {
    const current = ++renderToken
    if (isDiagram) {
      highlightedHtml.value = fallbackHtml.value
      return
    }
    try {
      const html = await highlightCode(code, lang, { highlightPlaceholders })
      if (current === renderToken) {
        highlightedHtml.value = html
      }
    } catch {
      if (current === renderToken) {
        highlightedHtml.value = fallbackHtml.value
      }
    }
  },
  { immediate: true },
)

async function handleCopy() {
  if (!isSupported.value) return
  await copy(props.code)
}
</script>

<template>
  <div
    class="my-5 overflow-hidden rounded-[8px] border border-code-border bg-code text-code-fg"
  >
    <!-- Compact header bar -->
    <div
      class="flex h-9 items-center justify-between gap-2 border-b border-code-border bg-code-header px-3.5"
    >
      <div class="flex min-w-0 items-center gap-2">
        <span class="truncate font-mono text-[11px] font-medium tracking-wide text-zinc-400">
          {{ headerLabel }}
        </span>
        <Badge
          v-if="highlightPlaceholders"
          variant="outline"
          class="h-4 rounded-[4px] border-indigo-400/40 bg-indigo-500/10 px-1.5 text-[10px] font-medium text-indigo-300"
        >
          Template
        </Badge>
      </div>

      <Button
        v-if="!isDiagram"
        type="button"
        variant="ghost"
        size="sm"
        class="h-6 gap-1.5 rounded-[5px] px-2 text-[11px] font-medium text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
        :aria-label="copied ? 'Đã copy code' : 'Copy code'"
        @click="handleCopy"
      >
        <Check v-if="copied" class="size-3 text-emerald-400" />
        <Copy v-else class="size-3" />
        <span>{{ copied ? 'Đã copy!' : 'Copy' }}</span>
      </Button>
    </div>

    <!-- Scrollable code content -->
    <div
      class="code-block-body overflow-x-auto"
      :class="isDiagram ? 'tracking-normal' : ''"
      v-html="highlightedHtml || fallbackHtml"
    />
  </div>
</template>
````

## File: DevAtlas/src/components/DocsReference.vue
````vue
<script setup lang="ts">
import { BookOpen, ExternalLink } from '@lucide/vue'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { DocLink } from '@/types/content'

defineProps<{
  docs: DocLink[]
}>()

function extractHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
</script>

<template>
  <Card
    v-if="docs.length > 0"
    class="mt-10 rounded-[8px] border bg-surface"
  >
    <CardHeader class="pb-3">
      <div class="flex items-center gap-2">
        <BookOpen class="size-4 text-brand" />
        <CardTitle class="text-base font-semibold tracking-tight">
          Đối chiếu tài liệu chính chủ
        </CardTitle>
      </div>
      <CardDescription class="text-xs leading-relaxed">
        Mở trực tiếp tài liệu gốc để kiểm chứng cú pháp, hành vi và các cập nhật mới nhất.
      </CardDescription>
    </CardHeader>

    <CardContent class="grid gap-2 sm:grid-cols-2">
      <a
        v-for="doc in docs"
        :key="doc.url"
        :href="doc.url"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-center justify-between gap-3 rounded-[6px] border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:border-brand/50 hover:bg-card"
      >
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-foreground group-hover:text-brand">
            {{ doc.label }}
          </p>
          <p class="truncate font-mono text-[11px] text-muted-foreground">
            {{ extractHost(doc.url) }}
          </p>
        </div>
        <ExternalLink
          class="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
        />
      </a>
    </CardContent>
  </Card>
</template>
````

## File: DevAtlas/src/components/LessonLayout.vue
````vue
<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import type { LessonLevel, LessonMeta, TocItem } from '@/types/content'

const props = withDefaults(
  defineProps<{
    title: string
    level?: LessonLevel
    courseTitle?: string
    partTitle?: string
    toc?: TocItem[]
    prev?: LessonMeta | null
    next?: LessonMeta | null
    basePath?: string
  }>(),
  {
    level: 'core',
    courseTitle: undefined,
    partTitle: undefined,
    toc: () => [],
    prev: null,
    next: null,
    basePath: '',
  },
)

const activeId = ref<string>('')
let observer: IntersectionObserver | null = null

function setupScrollSpy() {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (typeof window === 'undefined' || props.toc.length === 0) return

  activeId.value = props.toc[0]?.id ?? ''

  const elements = props.toc
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null)

  if (elements.length === 0) return

  const visible = new Set<string>()

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target.id)
        } else {
          visible.delete(entry.target.id)
        }
      }

      if (visible.size > 0) {
        const firstVisible = props.toc.find((item) => visible.has(item.id))
        if (firstVisible) activeId.value = firstVisible.id
      } else {
        // Fallback: heading cuối cùng nằm phía trên viewport
        const scrollTop = window.scrollY + 120
        let lastPassed = props.toc[0]?.id ?? ''
        for (const item of props.toc) {
          const el = document.getElementById(item.id)
          if (el && el.offsetTop <= scrollTop) {
            lastPassed = item.id
          }
        }
        activeId.value = lastPassed
      }
    },
    {
      rootMargin: '-72px 0px -65% 0px',
      threshold: 0,
    },
  )

  for (const el of elements) {
    observer.observe(el)
  }
}

watch(
  () => props.toc,
  async () => {
    await nextTick()
    setupScrollSpy()
  },
  { immediate: true },
)

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <div class="mx-auto flex max-w-[1180px] gap-10 px-4 py-10 sm:px-6">
    <!-- Center Content (max 720px) -->
    <article class="min-w-0 max-w-[720px] flex-1">
      <!-- Breadcrumb slot -->
      <slot name="breadcrumb" />

      <!-- Title & badges -->
      <header class="space-y-3 border-b pb-6">
        <div class="flex flex-wrap items-center gap-2">
          <Badge v-if="courseTitle" variant="secondary" class="rounded-[4px] text-[11px]">
            {{ courseTitle }}
          </Badge>
          <Badge
            v-if="partTitle"
            variant="outline"
            class="rounded-[4px] text-[11px] font-normal text-muted-foreground"
          >
            {{ partTitle }}
          </Badge>
          <Badge
            v-if="level === 'advanced'"
            variant="outline"
            class="rounded-[4px] border-brand/40 text-[11px] text-brand"
          >
            Nâng cao
          </Badge>
        </div>
        <h1 class="text-foreground">{{ title }}</h1>
        <p
          v-if="level === 'advanced'"
          class="rounded-[6px] border-l-[3px] border-l-brand bg-brand-soft px-3.5 py-2 text-sm text-foreground"
        >
          Bài này tuỳ chọn, học khi đã vững phần Cơ bản.
        </p>
      </header>

      <!-- Main lesson content -->
      <div class="mt-8">
        <slot />
      </div>

      <!-- Docs reference card slot -->
      <slot name="docs" />

      <!-- Prev / Next Navigation -->
      <nav
        v-if="prev || next"
        class="mt-10 grid gap-4 border-t pt-6 sm:grid-cols-2"
        aria-label="Điều hướng bài trước và bài tiếp theo"
      >
        <RouterLink
          v-if="prev"
          :to="`${basePath}/${prev.slug}`"
          class="group flex flex-col gap-1 rounded-[8px] border p-4 transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
        >
          <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeft class="size-3.5" />
            Bài trước
          </span>
          <span class="text-sm font-medium text-foreground group-hover:text-brand">
            {{ prev.title }}
          </span>
        </RouterLink>
        <div v-else />

        <RouterLink
          v-if="next"
          :to="`${basePath}/${next.slug}`"
          class="group flex flex-col items-end gap-1 rounded-[8px] border p-4 text-right transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
        >
          <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Bài tiếp theo
            <ArrowRight class="size-3.5" />
          </span>
          <span class="text-sm font-medium text-foreground group-hover:text-brand">
            {{ next.title }}
          </span>
        </RouterLink>
      </nav>
    </article>

    <!-- Right TOC (Desktop xl: 200px sticky) -->
    <aside
      v-if="toc.length > 0"
      class="hidden w-[200px] shrink-0 xl:block"
      aria-label="Trên trang này"
    >
      <div class="sticky top-24 space-y-3">
        <p class="text-xs font-semibold tracking-tight text-foreground">
          Trên trang này
        </p>
        <ul class="space-y-1.5 border-l text-xs">
          <li v-for="item in toc" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="-ml-px block border-l-2 py-0.5 leading-snug transition-colors duration-150"
              :class="[
                item.level === 3 ? 'pl-5' : 'pl-3',
                activeId === item.id
                  ? 'border-brand font-medium text-brand'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              ]"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
````

## File: DevAtlas/src/components/Navbar.vue
````vue
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Search, Sun } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import Sidebar from '@/components/Sidebar.vue'
import SearchCommand from '@/components/SearchCommand.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { isDark, toggleDark } = useTheme()

const searchOpen = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { label: 'Frontend', to: '/frontend', match: '/frontend' },
  { label: 'Cheatsheet', to: '/cheatsheet', match: '/cheatsheet' },
  { label: 'Playground', to: '/playground', match: '/playground' },
]

function isActive(match: string) {
  return route.path === match || route.path.startsWith(`${match}/`)
}

const themeLabel = computed(() => (isDark.value ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'))

function handleKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="sticky top-0 z-40 h-14 w-full border-b bg-background/85 backdrop-blur-md"
  >
    <div class="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
      <!-- Left: Mobile trigger + Logo + Nav -->
      <div class="flex items-center gap-3 md:gap-6">
        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="lg:hidden"
              aria-label="Mở menu điều hướng"
            >
              <Menu class="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" class="w-[280px] p-0">
            <SheetHeader class="border-b px-4 py-3 text-left">
              <SheetTitle class="text-base font-semibold tracking-tight">
                DevAtlas
              </SheetTitle>
            </SheetHeader>
            <Sidebar @navigate="mobileOpen = false" />
          </SheetContent>
        </Sheet>

        <RouterLink
          to="/"
          class="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-brand"
        >
          <span
            class="flex size-6 items-center justify-center rounded-[6px] bg-brand text-[11px] font-bold text-primary-foreground"
            aria-hidden="true"
          >
            D
          </span>
          <span>DevAtlas</span>
        </RouterLink>

        <nav class="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-[6px] px-2.5 py-1.5 text-sm transition-colors duration-150"
            :class="
              isActive(item.match)
                ? 'font-medium text-brand'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            "
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>

      <!-- Right: Search + Theme Toggle -->
      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          class="h-8 w-8 justify-center px-0 text-muted-foreground sm:w-52 sm:justify-between sm:px-2.5"
          aria-label="Tìm kiếm (Ctrl+K)"
          @click="searchOpen = true"
        >
          <span class="flex items-center gap-2 text-xs font-normal">
            <Search class="size-3.5 shrink-0" />
            <span class="hidden sm:inline">Tìm kiếm...</span>
          </span>
          <kbd
            class="hidden rounded-[4px] border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block"
          >
            Ctrl K
          </kbd>
        </Button>

        <Tooltip>
          <TooltipTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="size-8 text-muted-foreground hover:text-foreground"
              :aria-label="themeLabel"
              @click="toggleDark()"
            >
              <Sun v-if="isDark" class="size-4" />
              <Moon v-else class="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <span>{{ themeLabel }}</span>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>

    <SearchCommand v-model:open="searchOpen" />
  </header>
</template>
````

## File: DevAtlas/src/components/Quiz.vue
````vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { CheckCircle2, RotateCcw, XCircle } from '@lucide/vue'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { QuizItem } from '@/types/content'

const props = defineProps<{
  items: QuizItem[]
}>()

// Trạng thái chấm tại chỗ, KHÔNG lưu localStorage hay gửi server (AGENT.md mục 4.5).
const selected = ref<Record<number, string>>({})
const checked = ref<Record<number, boolean>>({})

watch(
  () => props.items,
  () => {
    selected.value = {}
    checked.value = {}
  },
)

const answeredCount = computed(() =>
  Object.keys(checked.value).filter((key) => checked.value[Number(key)]).length,
)

const correctCount = computed(() =>
  props.items.reduce((acc, item, idx) => {
    if (!checked.value[idx]) return acc
    return Number(selected.value[idx]) === item.answer ? acc + 1 : acc
  }, 0),
)

function selectOption(qIdx: number, optIdx: string) {
  selected.value = { ...selected.value, [qIdx]: optIdx }
  if (checked.value[qIdx]) {
    checked.value = { ...checked.value, [qIdx]: false }
  }
}

function checkAnswer(qIdx: number) {
  if (selected.value[qIdx] === undefined) return
  checked.value = { ...checked.value, [qIdx]: true }
}

function isCorrect(qIdx: number): boolean {
  const item = props.items[qIdx]
  if (!item || selected.value[qIdx] === undefined) return false
  return Number(selected.value[qIdx]) === item.answer
}

function optionClasses(qIdx: number, oIdx: number): string {
  const isSelected = selected.value[qIdx] === String(oIdx)
  const isChecked = checked.value[qIdx]
  const item = props.items[qIdx]
  if (!item) return 'border-border'

  if (!isChecked) {
    return isSelected
      ? 'border-brand bg-brand-soft'
      : 'border-border hover:border-foreground/25 hover:bg-surface'
  }
  if (oIdx === item.answer) {
    return 'border-success bg-success-bg'
  }
  if (isSelected && oIdx !== item.answer) {
    return 'border-error bg-error-bg'
  }
  return 'border-border opacity-70'
}

function resetAll() {
  selected.value = {}
  checked.value = {}
}
</script>

<template>
  <div v-if="items.length > 0" class="my-5 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
      <span>Chấm tại chỗ để tự kiểm tra — không lưu điểm hay tiến độ.</span>
      <div class="flex items-center gap-2">
        <Badge
          v-if="answeredCount > 0"
          variant="secondary"
          class="rounded-[4px] font-mono text-[11px]"
        >
          {{ correctCount }}/{{ items.length }} đúng
        </Badge>
        <Button
          v-if="Object.keys(selected).length > 0"
          type="button"
          variant="ghost"
          size="sm"
          class="h-7 gap-1 px-2 text-xs"
          @click="resetAll"
        >
          <RotateCcw class="size-3" />
          Làm lại
        </Button>
      </div>
    </div>

    <Card
      v-for="(item, qIdx) in items"
      :key="qIdx"
      class="rounded-[8px] border bg-card"
    >
      <CardHeader class="pb-3">
        <div class="flex items-center justify-between gap-2">
          <Badge variant="outline" class="rounded-[4px] font-mono text-[11px]">
            Câu {{ qIdx + 1 }}/{{ items.length }}
          </Badge>
          <span
            v-if="checked[qIdx]"
            class="inline-flex items-center gap-1 text-xs font-medium"
            :class="isCorrect(qIdx) ? 'text-success' : 'text-error'"
          >
            <CheckCircle2 v-if="isCorrect(qIdx)" class="size-3.5" />
            <XCircle v-else class="size-3.5" />
            {{ isCorrect(qIdx) ? 'Chính xác' : 'Chưa đúng' }}
          </span>
        </div>
        <CardTitle class="pt-1.5 text-[15px] leading-snug font-semibold">
          {{ item.question }}
        </CardTitle>
        <CardDescription class="sr-only">Chọn một đáp án</CardDescription>
      </CardHeader>

      <CardContent class="space-y-4">
        <RadioGroup
          :model-value="selected[qIdx]"
          class="space-y-2"
          @update:model-value="(val) => selectOption(qIdx, String(val))"
        >
          <label
            v-for="(option, oIdx) in item.options"
            :key="oIdx"
            :for="`quiz-${qIdx}-${oIdx}`"
            class="flex cursor-pointer items-start gap-3 rounded-[6px] border px-3.5 py-2.5 text-sm leading-snug transition-colors duration-150"
            :class="optionClasses(qIdx, oIdx)"
          >
            <RadioGroupItem
              :id="`quiz-${qIdx}-${oIdx}`"
              :value="String(oIdx)"
              class="mt-0.5 shrink-0"
            />
            <span class="flex-1 text-foreground">{{ option }}</span>
          </label>
        </RadioGroup>

        <div class="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            class="h-8 rounded-[6px] bg-brand text-xs text-primary-foreground hover:bg-brand/90"
            :disabled="selected[qIdx] === undefined || checked[qIdx]"
            @click="checkAnswer(qIdx)"
          >
            Kiểm tra đáp án
          </Button>
        </div>

        <Alert
          v-if="checked[qIdx]"
          class="rounded-[6px] border-l-[3px]"
          :class="
            isCorrect(qIdx)
              ? 'border-l-success bg-success-bg'
              : 'border-l-error bg-error-bg'
          "
        >
          <AlertDescription class="text-sm leading-relaxed text-foreground">
            <strong class="font-semibold">Giải thích:</strong> {{ item.explanation }}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  </div>
</template>
````

## File: DevAtlas/src/components/SearchCommand.vue
````vue
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen, FileCode2, FolderGit2 } from '@lucide/vue'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { loadAllCourses } from '@/composables/useContent'
import type { CourseMeta } from '@/types/content'

const open = defineModel<boolean>('open', { default: false })

const router = useRouter()
const courses = ref<CourseMeta[]>([])

onMounted(async () => {
  courses.value = await loadAllCourses()
})

watch(open, async (isOpen) => {
  if (isOpen && courses.value.length === 0) {
    courses.value = await loadAllCourses()
  }
})

function navigate(path: string) {
  open.value = false
  router.push(path)
}
</script>

<template>
  <CommandDialog
    v-model:open="open"
    title="Tìm kiếm"
    description="Tìm nhanh khoá học hoặc bài học trên DevAtlas"
  >
    <CommandInput placeholder="Tìm khoá học, bài học..." />
    <CommandList>
      <CommandEmpty>Không tìm thấy kết quả phù hợp.</CommandEmpty>

      <CommandGroup heading="Khoá học">
        <CommandItem
          v-for="course in courses"
          :key="`${course.track}/${course.category}/${course.slug}`"
          :value="`course ${course.title} ${course.category} ${course.description}`"
          @select="navigate(`/${course.track}/${course.category}/${course.slug}`)"
        >
          <FolderGit2 class="mr-2 size-4 text-muted-foreground" />
          <span class="font-medium">{{ course.title }}</span>
          <span class="ml-auto text-xs text-muted-foreground capitalize">{{ course.category }}</span>
        </CommandItem>
      </CommandGroup>

      <CommandSeparator />

      <CommandGroup heading="Bài học">
        <template v-for="course in courses" :key="`lessons-${course.slug}`">
          <template v-for="part in course.parts" :key="`${course.slug}-${part.id}`">
            <CommandItem
              v-for="lesson in part.lessons"
              :key="`${course.slug}-${lesson.slug}`"
              :value="`${course.shortTitle} ${part.title} ${lesson.title} ${lesson.slug}`"
              @select="navigate(`/${course.track}/${course.category}/${course.slug}/${lesson.slug}`)"
            >
              <FileCode2 class="mr-2 size-4 text-muted-foreground" />
              <span class="truncate">{{ lesson.title }}</span>
              <span class="ml-auto shrink-0 text-xs text-muted-foreground">{{ course.shortTitle }}</span>
            </CommandItem>
          </template>
        </template>
      </CommandGroup>

      <CommandSeparator />

      <CommandGroup heading="Trang khác">
        <CommandItem value="cheatsheet tra cuu nhanh" @select="navigate('/cheatsheet')">
          <BookOpen class="mr-2 size-4 text-muted-foreground" />
          <span>Cheatsheet</span>
        </CommandItem>
        <CommandItem value="playground thu nghiem api axios zod" @select="navigate('/playground')">
          <FileCode2 class="mr-2 size-4 text-muted-foreground" />
          <span>Playground</span>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </CommandDialog>
</template>
````

## File: DevAtlas/src/components/Sidebar.vue
````vue
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronRight } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  getNonEmptyTracks,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const emit = defineEmits<{
  navigate: []
}>()

const route = useRoute()

const tracks = computed(() => getNonEmptyTracks())

const activeTrackId = computed(() => {
  const param = route.params.track
  if (typeof param === 'string' && tracks.value.some((t) => t.id === param)) {
    return param
  }
  return tracks.value[0]?.id ?? 'frontend'
})

const activeTrack = computed(() => tracks.value.find((t) => t.id === activeTrackId.value))
const visibleCategories = computed(() =>
  activeTrack.value ? getVisibleCategories(activeTrack.value) : [],
)

const coursesMap = ref<Record<string, CourseMeta>>({})
const partOpenState = ref<Record<string, boolean>>({})

async function ensureCoursesLoaded(trackId: string) {
  const list = await loadTrackCourses(trackId)
  const next = { ...coursesMap.value }
  for (const course of list) {
    next[`${course.track}/${course.category}/${course.slug}`] = course
  }
  coursesMap.value = next
  syncDefaultPartState(list)
}

function partKey(course: CourseMeta, partId: string) {
  return `${course.track}/${course.category}/${course.slug}/${partId}`
}

function syncDefaultPartState(list: CourseMeta[]) {
  const next = { ...partOpenState.value }
  for (const course of list) {
    for (const part of course.parts) {
      const key = partKey(course, part.id)
      const containsActiveLesson =
        route.params.course === course.slug &&
        part.lessons.some((l) => l.slug === route.params.lesson)

      if (containsActiveLesson) {
        next[key] = true
      } else if (!(key in next)) {
        // Part "Nâng cao" thu gọn mặc định (AGENT.md mục 3)
        next[key] = part.level !== 'advanced'
      }
    }
  }
  partOpenState.value = next
}

function getCourse(trackId: string, categoryId: string, slug: string): CourseMeta | undefined {
  return coursesMap.value[`${trackId}/${categoryId}/${slug}`]
}

function isCourseActive(course: CourseMeta): boolean {
  return (
    route.params.track === course.track &&
    route.params.category === course.category &&
    route.params.course === course.slug
  )
}

function isLessonActive(course: CourseMeta, lessonSlug: string): boolean {
  return isCourseActive(course) && route.params.lesson === lessonSlug
}

function getPartOpen(course: CourseMeta, partId: string): boolean {
  return partOpenState.value[partKey(course, partId)] ?? true
}

function setPartOpen(course: CourseMeta, partId: string, value: boolean) {
  partOpenState.value = {
    ...partOpenState.value,
    [partKey(course, partId)]: value,
  }
}

onMounted(() => {
  ensureCoursesLoaded(activeTrackId.value)
})

watch(activeTrackId, (id) => {
  ensureCoursesLoaded(id)
})

watch(
  () => [route.params.course, route.params.lesson],
  () => {
    const list = Object.values(coursesMap.value)
    if (list.length > 0) syncDefaultPartState(list)
  },
)
</script>

<template>
  <ScrollArea class="h-full">
    <nav class="space-y-6 px-3 py-5" aria-label="Cấu trúc khoá học">
      <!-- Track title -->
      <div v-if="activeTrack" class="px-2">
        <RouterLink
          :to="`/${activeTrack.id}`"
          class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          @click="emit('navigate')"
        >
          <span>{{ activeTrack.shortTitle }} Track</span>
        </RouterLink>
      </div>

      <!-- Categories (empty categories are hidden) -->
      <div
        v-for="category in visibleCategories"
        :key="category.id"
        class="space-y-2"
      >
        <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {{ category.title }}
        </p>

        <div class="space-y-3">
          <div
            v-for="slug in category.courses"
            :key="slug"
            class="space-y-1"
          >
            <template v-if="getCourse(activeTrackId, category.id, slug)">
              <RouterLink
                :to="`/${activeTrackId}/${category.id}/${slug}`"
                class="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-sm font-medium transition-colors duration-150"
                :class="
                  isCourseActive(getCourse(activeTrackId, category.id, slug)!) && !route.params.lesson
                    ? 'bg-brand-soft text-brand'
                    : 'text-foreground hover:bg-muted'
                "
                @click="emit('navigate')"
              >
                <component
                  :is="resolveCourseIcon(getCourse(activeTrackId, category.id, slug)!.icon)"
                  class="size-4 shrink-0 text-muted-foreground"
                />
                <span class="truncate">{{ getCourse(activeTrackId, category.id, slug)!.shortTitle }}</span>
              </RouterLink>

              <p
                v-if="getCourse(activeTrackId, category.id, slug)!.parts.length === 0"
                class="ml-2 px-2 py-1 text-xs text-muted-foreground"
              >
                Sắp ra mắt
              </p>

              <div v-else class="ml-2 space-y-1 border-l pl-2">
                <Collapsible
                  v-for="part in getCourse(activeTrackId, category.id, slug)!.parts"
                  :key="part.id"
                  :open="getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)"
                  @update:open="
                    (val) => setPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id, val)
                  "
                >
                  <CollapsibleTrigger
                    class="flex w-full items-center justify-between gap-1.5 rounded-[6px] px-2 py-1 text-left text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                  >
                    <span class="flex items-center gap-1 truncate">
                      <ChevronRight
                        class="size-3.5 shrink-0 transition-transform duration-150"
                        :class="
                          getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)
                            ? 'rotate-90'
                            : ''
                        "
                      />
                      <span class="truncate">{{ part.title }}</span>
                    </span>
                    <Badge
                      v-if="part.level === 'advanced'"
                      variant="secondary"
                      class="h-4 shrink-0 rounded-[4px] px-1.5 text-[10px] font-medium"
                    >
                      Nâng cao
                    </Badge>
                  </CollapsibleTrigger>

                  <CollapsibleContent class="mt-0.5 space-y-0.5 pl-3">
                    <RouterLink
                      v-for="lesson in part.lessons"
                      :key="lesson.slug"
                      :to="`/${activeTrackId}/${category.id}/${slug}/${lesson.slug}`"
                      class="relative block rounded-[6px] py-1.5 pl-2.5 pr-2 text-[13px] leading-snug transition-colors duration-150"
                      :class="
                        isLessonActive(getCourse(activeTrackId, category.id, slug)!, lesson.slug)
                          ? 'border-l-2 border-brand bg-brand-soft font-medium text-brand'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      "
                      @click="emit('navigate')"
                    >
                      {{ lesson.title }}
                    </RouterLink>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </template>
          </div>
        </div>
      </div>
    </nav>
  </ScrollArea>
</template>
````

## File: DevAtlas/src/components/SyntaxBreakdown.vue
````vue
<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import CodeBlock from '@/components/CodeBlock.vue'
import type { BreakdownRow } from '@/types/content'

withDefaults(
  defineProps<{
    headers?: string[]
    rows: BreakdownRow[]
    diagram?: string
    note?: string
  }>(),
  {
    headers: () => ['Phần', 'Ý nghĩa', 'Bắt buộc?', 'Kiểu'],
    diagram: undefined,
    note: undefined,
  },
)
</script>

<template>
  <div class="my-5 space-y-4">
    <div class="overflow-hidden rounded-[8px] border bg-card">
      <Table>
        <TableHeader class="bg-surface">
          <TableRow class="hover:bg-surface">
            <TableHead
              v-for="(header, idx) in headers"
              :key="idx"
              class="h-10 px-4 text-xs font-semibold tracking-wide text-muted-foreground"
            >
              {{ header }}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow
            v-for="(row, rowIdx) in rows"
            :key="rowIdx"
            class="align-top transition-colors hover:bg-surface/60"
          >
            <TableCell
              class="px-4 py-3 font-mono text-[13px] font-medium whitespace-nowrap text-foreground"
              v-html="row.part"
            />
            <TableCell
              class="px-4 py-3 text-sm leading-relaxed text-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.meaning"
            />
            <TableCell
              v-if="headers.length >= 3"
              class="px-4 py-3 text-sm text-muted-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.required"
            />
            <TableCell
              v-if="headers.length >= 4"
              class="px-4 py-3 text-sm text-muted-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.type"
            />
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <p v-if="note" class="text-sm leading-relaxed text-muted-foreground">
      {{ note }}
    </p>

    <CodeBlock
      v-if="diagram"
      :code="diagram"
      :is-diagram="true"
      title="Đọc từ trái sang phải"
    />
  </div>
</template>
````

## File: DevAtlas/src/composables/useContent.ts
````typescript
import { computed } from 'vue'
import { tracks } from '@/content/tracks'
import { parseFrontmatter } from '@/lib/frontmatter'
import type {
  CategoryId,
  CategoryMeta,
  CourseMeta,
  CourseMetaFile,
  CoursePart,
  CoursePartDefinition,
  LessonLevel,
  LessonMeta,
  TrackMeta,
} from '@/types/content'

// Lazy-load mọi file meta.ts trong src/content/<track>/<category>/<course>/meta.ts
// Thêm course/track mới chỉ cần thêm thư mục + đăng ký trong tracks.ts.
const metaModules = import.meta.glob<{ default: CourseMetaFile }>(
  '../content/*/*/*/meta.ts',
  { eager: false },
)

// Chỉ đọc frontmatter để lập mục lục. Thân bài không được giữ trong cache sidebar.
const lessonRawModules = import.meta.glob<string>(
  '../content/*/*/*/lessons/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: false,
  },
)

interface LessonFileSummary {
  slug: string
  title: string
  level: LessonLevel
  part: string
  order: number
}

const courseCache = new Map<string, Promise<CourseMeta | null>>()
const lessonIndexCache = new Map<string, Promise<LessonFileSummary[]>>()

function courseKey(track: string, category: string, course: string): string {
  return `${track}/${category}/${course}`
}

function findModulePath(track: string, category: string, course: string): string | undefined {
  return `../content/${track}/${category}/${course}/meta.ts`
}

function isAdvancedPart(part: CoursePartDefinition): boolean {
  return part.level === 'advanced' || part.title.toLowerCase().includes('nâng cao')
}

function lessonSlugFromPath(path: string): string | null {
  const match = path.match(/\/lessons\/([^/]+)\.md$/)
  return match?.[1] ?? null
}

async function loadLessonIndex(
  track: string,
  category: string,
  course: string,
): Promise<LessonFileSummary[]> {
  const key = courseKey(track, category, course)
  const cached = lessonIndexCache.get(key)
  if (cached) return cached

  const task = (async () => {
    const prefix = `../content/${track}/${category}/${course}/lessons/`
    const entries = Object.entries(lessonRawModules).filter(([path]) => path.startsWith(prefix))
    const lessons = await Promise.all(
      entries.map(async ([path, loader]) => {
        const slug = lessonSlugFromPath(path)
        if (!slug) return null
        const raw = await loader()
        const { frontmatter } = parseFrontmatter(raw)
        return {
          slug,
          title: frontmatter.title || slug,
          level: frontmatter.level,
          part: frontmatter.part,
          order: frontmatter.order,
        } satisfies LessonFileSummary
      }),
    )
    return lessons.filter((item): item is LessonFileSummary => item !== null)
  })()

  lessonIndexCache.set(key, task)
  return task
}

function placeLesson(parts: CoursePart[], lesson: LessonFileSummary): CoursePart | undefined {
  const byTitle = parts.find((part) => part.title === lesson.part)
  if (lesson.level === 'advanced') {
    if (byTitle && isAdvancedPart(byTitle)) return byTitle
    return parts.find(isAdvancedPart) ?? byTitle
  }
  return byTitle
}

function attachLessons(source: CourseMetaFile, indexed: LessonFileSummary[]): CourseMeta {
  const parts: CoursePart[] = source.parts.map((part) => ({ ...part, lessons: [] }))

  for (const item of indexed) {
    const target = placeLesson(parts, item)
    if (!target) {
      if (import.meta.env.DEV) {
        console.warn(
          `[content] Bài ${source.slug}/${item.slug} có part "${item.part}" không khớp title nào trong meta.ts`,
        )
      }
      continue
    }
    const lesson: LessonMeta = {
      slug: item.slug,
      title: item.title,
      level: item.level,
      order: item.order,
    }
    target.lessons.push(lesson)
  }

  for (const part of parts) {
    part.lessons.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
  }

  return {
    ...source,
    parts: parts.filter((part) => part.lessons.length > 0),
  }
}

async function hydrateCourse(
  track: string,
  category: string,
  course: string,
): Promise<CourseMeta | null> {
  const modulePath = findModulePath(track, category, course)
  const loader = modulePath ? metaModules[modulePath] : undefined
  if (!loader) return null

  const [mod, indexed] = await Promise.all([
    loader(),
    loadLessonIndex(track, category, course),
  ])
  return attachLessons(mod.default, indexed)
}

export async function loadCourseMeta(
  track: string,
  category: string,
  course: string,
): Promise<CourseMeta | null> {
  const key = courseKey(track, category, course)
  const cached = courseCache.get(key)
  if (cached) return cached

  const task = hydrateCourse(track, category, course)
  courseCache.set(key, task)
  const result = await task
  if (!result) courseCache.delete(key)
  return result
}

export async function loadTrackCourses(trackId: string): Promise<CourseMeta[]> {
  const track = tracks.find((t) => t.id === trackId)
  if (!track) return []

  const results: CourseMeta[] = []
  for (const cat of track.categories) {
    for (const slug of cat.courses) {
      const meta = await loadCourseMeta(track.id, cat.id, slug)
      if (meta) results.push(meta)
    }
  }
  return results
}

export async function loadAllCourses(): Promise<CourseMeta[]> {
  const results: CourseMeta[] = []
  for (const track of tracks) {
    const items = await loadTrackCourses(track.id)
    results.push(...items)
  }
  return results
}

export function getTracks(): TrackMeta[] {
  return tracks
}

export function getNonEmptyTracks(): TrackMeta[] {
  return tracks.filter((t) => t.categories.some((c) => c.courses.length > 0))
}

export function getTrack(trackId: string): TrackMeta | undefined {
  return tracks.find((t) => t.id === trackId)
}

/** Chỉ trả về các category có ít nhất 1 course (category rỗng sẽ bị ẩn). */
export function getVisibleCategories(track: TrackMeta): CategoryMeta[] {
  return track.categories.filter((cat) => cat.courses.length > 0)
}

export function getCategory(trackId: string, categoryId: CategoryId): CategoryMeta | undefined {
  const track = getTrack(trackId)
  return track?.categories.find((c) => c.id === categoryId)
}

export function flattenLessons(course: CourseMeta): { partTitle: string; lesson: LessonMeta }[] {
  return course.parts.flatMap((part) =>
    part.lessons.map((lesson) => ({ partTitle: part.title, lesson })),
  )
}

export function getLessonNeighbors(
  course: CourseMeta,
  lessonSlug: string,
): { prev: LessonMeta | null; next: LessonMeta | null; current: LessonMeta | null } {
  const flat = flattenLessons(course).map((item) => item.lesson)
  const index = flat.findIndex((item) => item.slug === lessonSlug)
  if (index === -1) {
    return { prev: null, next: null, current: null }
  }
  return {
    prev: index > 0 ? flat[index - 1] ?? null : null,
    next: index < flat.length - 1 ? flat[index + 1] ?? null : null,
    current: flat[index] ?? null,
  }
}

export function useVisibleTracks() {
  return computed(() => getNonEmptyTracks())
}
````

## File: DevAtlas/src/composables/useLessons.ts
````typescript
import { parseLessonMarkdown } from '@/lib/markdown'
import type { LoadedLesson } from '@/types/content'

// Lazy-load mọi file bài học Markdown dạng raw text để tránh nhồi toàn bộ nội dung vào bundle chính.
const lessonModules = import.meta.glob<string>(
  '../content/*/*/*/lessons/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: false,
  },
)

const lessonCache = new Map<string, LoadedLesson>()

export function hasLessonFile(track: string, category: string, course: string, slug: string): boolean {
  const path = `../content/${track}/${category}/${course}/lessons/${slug}.md`
  return path in lessonModules
}

export async function loadLessonContent(
  track: string,
  category: string,
  course: string,
  slug: string,
): Promise<LoadedLesson | null> {
  const key = `${track}/${category}/${course}/${slug}`
  const cached = lessonCache.get(key)
  if (cached) return cached

  const modulePath = `../content/${track}/${category}/${course}/lessons/${slug}.md`
  const loader = lessonModules[modulePath]
  if (!loader) return null

  const raw = await loader()
  const parsed = parseLessonMarkdown(raw)
  lessonCache.set(key, parsed)
  return parsed
}
````

## File: DevAtlas/src/composables/useTheme.ts
````typescript
import { useDark, useToggle } from '@vueuse/core'

function safeStorage() {
  try {
    const testKey = '__devatlas_storage_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return window.localStorage
  } catch {
    return undefined
  }
}

const storage = typeof window !== 'undefined' ? safeStorage() : undefined

export function useTheme() {
  // Chỉ lưu duy nhất lựa chọn theme sáng/tối (không lưu bất kỳ trạng thái học tập nào).
  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    storageKey: 'devatlas-theme',
    storage,
  })

  const toggleDark = useToggle(isDark)

  return {
    isDark,
    toggleDark,
  }
}
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/01-intro-setup.md
````markdown
---
title: "Giới thiệu Vue 3, cài đặt dự án và cấu trúc file .vue (<script setup>)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 1
goals:
  - "Hiểu Vue 3 là gì và vì sao Single-File Component (.vue) giúp xây dựng giao diện dễ bảo trì."
  - "Tạo được dự án Vue 3 + TypeScript bằng Vite thông qua lệnh create-vue và khởi động bằng createApp()."
  - "Viết được component đầu tiên đúng chuẩn với <script setup lang=\"ts\">, <template> và <style scoped>."
docs:
  - label: "Vue.js: Introduction"
    url: "https://vuejs.org/guide/introduction.html"
  - label: "Vue.js: Quick Start"
    url: "https://vuejs.org/guide/quick-start.html"
  - label: "Vue.js: Creating a Vue Application"
    url: "https://vuejs.org/guide/essentials/application.html"
  - label: "Vue.js: <script setup>"
    url: "https://vuejs.org/api/sfc-script-setup.html"
quiz:
  - question: "Lệnh nào tạo một dự án Vue 3 mới dùng Vite theo tài liệu chính chủ?"
    options: ["npm install vue-cli", "npm create vue@latest", "npm init vue-app", "npx vue-start"]
    answer: 1
    explanation: "Vue 3 dùng công cụ chính thức create-vue qua lệnh npm create vue@latest để khởi tạo dự án trên nền Vite."
  - question: "Ứng dụng Vue có hiển thị lên trình duyệt không nếu bạn chỉ gọi createApp(App) mà quên .mount('#app')?"
    options: ["Có, Vue tự gắn vào thẻ body", "Có, Vue tự tìm thẻ div đầu tiên", "Không, ứng dụng chỉ được render sau khi gọi .mount()", "Tự động báo lỗi cú pháp khi build"]
    answer: 2
    explanation: "Theo tài liệu chính chủ, application instance không render bất kỳ thứ gì cho tới khi .mount() được gọi kèm selector hoặc phần tử DOM đích."
  - question: "Ưu điểm chính của <script setup lang=\"ts\"> so với <script> thường trong file .vue là gì?"
    options: ["Thay thế hoàn toàn thẻ <template>", "Tự động đưa biến, hàm và component import ở top-level ra dùng trong <template> mà không cần return", "Biến mọi CSS thành scoped", "Cho phép gọi API mà không cần async/await"]
    answer: 1
    explanation: "<script setup> là syntactic sugar lúc biên dịch cho Composition API: code gọn hơn, suy luận kiểu TypeScript tốt hơn và không phải viết return thủ công."
---

## 1. Mục tiêu bài học

- **Hiểu** Vue 3 là gì và vì sao dự án frontend dùng framework thay cho thao tác DOM thủ công.
- **Tạo** được dự án Vue 3 + TypeScript bằng `npm create vue@latest` và nắm cách `createApp(App).mount('#app')` khởi động ứng dụng.
- **Viết** được Single-File Component (`.vue`) đầu tiên với `<script setup lang="ts">`, `<template>` và `<style scoped>`.

## 2. Giải thích

### Vue 3 là gì?

**Vue** là một JavaScript framework dùng để xây dựng giao diện web (UI). Thay vì bạn tự viết hàng chục dòng `document.querySelector` và `innerText` mỗi khi dữ liệu thay đổi, bạn chỉ cần mô tả giao diện sẽ trông như thế nào ứng với từng dữ liệu; Vue tự cập nhật DOM khi dữ liệu đổi.

Hãy tưởng tượng việc xây một ngôi nhà. Làm bằng HTML/JS thuần giống như bạn tự trộn vữa, xếp từng viên gạch và mỗi lần muốn đổi màu tường lại phải tháo ra sơn lại bằng tay. **Vue** giống như **hệ thống nhà lắp ghép theo mô-đun**: mỗi phòng (header, danh sách user, nút bấm) là một **component** độc lập, có sẵn cấu trúc, logic và màu sơn riêng; khi cần tái sử dụng hoặc sửa đổi, bạn chỉ động tới đúng mô-đun đó.

### Vì sao dùng Vue thay vì HTML/JS thuần?

Với một trang tĩnh vài dòng chữ, HTML/JS thuần hoàn toàn đủ. Nhưng khi ứng dụng có nhiều màn hình, danh sách dữ liệu động (User, Post, Todo), form nhập liệu và trạng thái loading/error, thao tác DOM thủ công rất nhanh trở nên rối rắm và dễ sót cập nhật. Vue giải quyết bằng hai cơ chế cốt lõi: **declarative rendering** (giao diện bám theo dữ liệu) và **Single-File Component** (gom HTML, logic, CSS của một khối UI vào chung một file `.vue`).

Trong khoá học này, chúng ta chỉ dùng **Composition API** với `<script setup lang="ts">` (chuẩn khuyến nghị cho dự án Vue 3 hiện đại, kết hợp tốt nhất với TypeScript). *Options API* là cách viết cũ hơn và không dùng trong phần Cơ bản.

### So sánh nhanh

| Việc cần làm | HTML / JS thuần | Vue 3 (SFC + `<script setup>`) |
| --- | --- | --- |
| Hiển thị biến lên màn hình | Tự tìm element rồi gán `.textContent` | Viết `{{ variableName }}` trong `<template>` |
| Gom UI + logic + CSS | Thường tách 3 nơi xa nhau | Nằm chung 1 file `.vue`, có `<style scoped>` |
| Tái sử dụng khối giao diện | Copy-paste HTML hoặc ghép chuỗi | Tách thành component rồi import dùng lại |
| Kiểm tra kiểu với TypeScript | Phải tự cấu hình thủ công | Hỗ trợ sẵn với `<script setup lang="ts">` |

### Yêu cầu môi trường và cài đặt dự án

Trước khi tạo dự án, máy cần cài **Node.js** phiên bản mới (tài liệu chính chủ của Vue hiện yêu cầu `^22.18.0 || >=24.12.0`). Kiểm tra nhanh trong terminal:

```bash
node -v
```

> Lưu ý: Bạn có thể nhúng Vue qua CDN không cần bước build cho demo nhỏ, nhưng dự án thực tế với TypeScript và file `.vue` luôn dùng **Vite** thông qua công cụ chính thức `create-vue`.

## 3. Cú pháp

### 3.1. Tạo dự án Vue 3 bằng `create-vue`

**Lớp 1. Cú pháp tổng quát**

```bash
npm create vue@latest
cd <projectName>
npm install
npm run dev
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `npm create vue@latest` | Tải và chạy `create-vue` (bộ khởi tạo chính thức dùng Vite) | Có | lệnh terminal |
| `<projectName>` | Tên thư mục dự án bạn đặt khi CLI hỏi | Có | chuỗi không dấu, viết thường |
| `npm install` | Cài toàn bộ thư viện khai báo trong `package.json` | Có | lệnh terminal |
| `npm run dev` | Chạy server phát triển cục bộ có Hot Module Replacement | Có | lệnh terminal |

> **Ký hiệu lạ lần đầu gặp:** *HMR (Hot Module Replacement)* là tính năng của Vite giúp trình duyệt cập nhật ngay khi bạn lưu file mà không cần tải lại toàn bộ trang. Trong lúc `create-vue` hỏi tuỳ chọn, hãy bật **TypeScript** (`Yes`); các mục Router/Pinia sẽ học riêng ở Part B và Part C.

**Lớp 3a. Ví dụ tối thiểu** (tạo project và chạy lên)

```bash
npm create vue@latest
# Chọn: Project name = todo-demo, Add TypeScript? = Yes
cd todo-demo
npm install
npm run dev
```

**Lớp 3b. Ví dụ thực tế** (cấu trúc thư mục chính sau khi khởi tạo)

```text
todo-demo/
├─ index.html        # chứa thẻ <div id="app"></div> để Vue gắn vào
├─ package.json      # danh sách dependency và script (dev, build)
├─ tsconfig.json     # cấu hình TypeScript
└─ src/
   ├─ main.ts        # điểm vào khởi tạo ứng dụng bằng createApp()
   ├─ App.vue        # root component (thành phần gốc)
   └─ components/    # thư mục chứa các component con
```

### 3.2. Khởi động ứng dụng với `createApp()` và `.mount()`

Mọi ứng dụng Vue bắt đầu từ một file điểm vào (thường là `src/main.ts`). File này tạo ra **application instance** từ component gốc rồi gắn vào thẻ HTML trong `index.html`.

**Lớp 1. Cú pháp tổng quát**

```ts
import { createApp } from 'vue'
import <RootComponent> from './<RootComponent>.vue'

const <appName> = createApp(<RootComponent>)
<appName>.mount('<cssSelector>')
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `createApp` | Hàm của Vue tạo một *application instance* mới | Có | hàm |
| `<RootComponent>` | Component gốc bao bọc toàn bộ cây giao diện (thường là `App`) | Có | component Vue |
| `<appName>` | Tên biến giữ instance để cấu hình thêm nếu cần | Có (hoặc nối chuỗi `.mount()`) | tên biến |
| `.mount('<cssSelector>')` | Gắn ứng dụng vào phần tử DOM thật trong `index.html` | Có | `string` (CSS selector) |

**Đọc từ trái sang phải**

```
createApp(App).mount('#app')
│         │    │     └─ CSS selector trỏ tới <div id="app"></div> trong index.html
│         │    └─ lệnh bắt đầu render giao diện lên DOM thật
│         └─ component gốc (App.vue)
└─ hàm tạo một ứng dụng Vue mới
```

**Lớp 3a. Ví dụ tối thiểu** (dạng nối chuỗi gọn)

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

**Lớp 3b. Ví dụ thực tế** (tách biến `app` để dễ gắn plugin sau này như Router hoặc Pinia)

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'

// Tạo instance trước, gắn plugin ở đây (sẽ học ở Part B & C)
const app = createApp(App)

app.mount('#app')
```

> Ghi chú: Với cấu hình nâng cao như `app.config.errorHandler` hoặc viết plugin riêng, xem thêm ở Part D (Nâng cao) hoặc trang tài liệu `Creating a Vue Application`.

### 3.3. Cấu trúc Single-File Component (`.vue`)

Mỗi file `.vue` gói gọn 3 phần độc lập: logic (`<script setup lang="ts">`), giao diện (`<template>`) và kiểu dáng (`<style scoped>`).

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <valueName> = '<sampleText>'
</script>

<template>
  <section class="<className>">
    <h1>{{ <valueName> }}</h1>
  </section>
</template>

<style scoped>
.<className> {
  color: <colorValue>;
}
</style>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<script setup lang="ts">` | Nơi viết logic TypeScript; biến/hàm top-level dùng thẳng được trong `<template>` | Nên có | khối TS |
| `<template>` | Khai báo cấu trúc HTML của component | Có (nếu có UI) | cú pháp template Vue |
| `{{ <valueName> }}` | Hiển thị giá trị biến ra màn hình (*interpolation*) | Tuỳ nhu cầu | biểu thức JS/TS |
| `<style scoped>` | CSS chỉ áp dụng riêng cho component hiện tại, tránh rò rỉ | Tuỳ chọn | CSS |

> **Ký hiệu lạ lần đầu gặp:** dấu ngoặc nhọn đôi `{{ ... }}` gọi là *mustache syntax* (text interpolation) — Vue thay phần bên trong bằng giá trị của biến. Thuộc tính `scoped` giúp CSS bạn viết trong file này không vô tình làm đổi màu nút ở component khác.

**Lớp 3a. Ví dụ tối thiểu**

```vue
<!-- src/App.vue -->
<script setup lang="ts">
const greeting = 'Hello Vue 3'
</script>

<template>
  <h1>{{ greeting }}</h1>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị thẻ thông tin User có kiểu TypeScript rõ ràng)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User {
  id: number
  name: string
  role: string
}

// Dữ liệu User mẫu (chưa có reactivity, học ở bài 03)
const currentUser: User = { id: 1, name: 'Leanne Graham', role: 'Frontend Engineer' }
</script>

<template>
  <article class="user-card">
    <h2>{{ currentUser.name }}</h2>
    <p>{{ currentUser.role }}</p>
  </article>
</template>

<style scoped>
.user-card { padding: 16px; border: 1px solid #eaeaea; border-radius: 8px; }
</style>
```

## 4. Lỗi thường gặp

### Lỗi 1. Sai selector trong `.mount()`

```ts
// ❌ Sai: thiếu dấu # nên Vue tìm thẻ <app> thay vì id="app"
createApp(App).mount('app')

// ✅ Đúng: phải khớp với <div id="app"></div> trong index.html
createApp(App).mount('#app')
```

**Vì sao:** `.mount()` nhận một CSS selector (giống `document.querySelector`). Thiếu `#` khiến Vue không tìm thấy nơi để gắn giao diện.

### Lỗi 2. Quên gọi `.mount()`

```ts
// ❌ Sai: tạo app instance nhưng không gắn vào DOM
import { createApp } from 'vue'
import App from './App.vue'

createApp(App)

// ✅ Đúng
const app = createApp(App)
app.mount('#app')
```

**Vì sao:** Ứng dụng Vue chỉ bắt đầu render sau khi `.mount()` được gọi; nếu quên, trang web sẽ trắng tinh dù không có lỗi cú pháp.

### Lỗi 3. Quên thuộc tính `setup` hoặc viết `export default` trong `<script setup>`

```vue
<!-- ❌ Sai: thiếu `setup` nên biến không tự lộ ra template -->
<script lang="ts">
const title = 'Todo List'
</script>

<!-- ✅ Đúng: dùng <script setup lang="ts"> -->
<script setup lang="ts">
const title = 'Todo List'
</script>
```

**Vì sao:** Chỉ khi có từ khoá `setup`, Vue mới tự biên dịch biến, hàm và import ở cấp cao nhất ra cho `<template>` dùng trực tiếp.

### Lỗi 4. Viết `<style>` không có `scoped` khi muốn style riêng

```vue
<!-- ❌ Sai: ảnh hưởng tới TẤT CẢ thẻ h2 trong toàn bộ ứng dụng -->
<style>
h2 {
  color: red;
}
</style>

<!-- ✅ Đúng: chỉ áp dụng trong file component này -->
<style scoped>
h2 {
  color: red;
}
</style>
```

**Vì sao:** Mặc định CSS trong file `.vue` là global. Thêm `scoped` giúp Vue tự gắn thuộc tính định danh riêng cho từng component.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Vue 3 là framework xây dựng UI theo mô hình component: dữ liệu đổi, giao diện tự cập nhật.
- Khởi tạo dự án chuẩn bằng `npm create vue@latest` (dùng Vite, bật TypeScript; yêu cầu Node.js `^22.18.0 || >=24.12.0`).
- Điểm vào `src/main.ts` luôn tạo instance bằng `createApp(App)` và gắn lên DOM thật bằng `.mount('#app')`.
- Mỗi file `.vue` (SFC) gom `<script setup lang="ts">`, `<template>` và `<style scoped>` vào một nơi.
- Dùng `<script setup lang="ts">` để biến và hàm tự dùng được trong `<template>` mà không cần `return`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Introduction](https://vuejs.org/guide/introduction.html): đối chiếu định nghĩa Vue, declarative rendering và Single-File Component ở mục 2.
- [Vue.js: Quick Start](https://vuejs.org/guide/quick-start.html): đối chiếu yêu cầu Node.js và quy trình tạo dự án bằng `npm create vue@latest` ở mục 3.1.
- [Vue.js: Creating a Vue Application](https://vuejs.org/guide/essentials/application.html): đối chiếu cách dùng `createApp()`, root component và `.mount('#app')` ở mục 3.2.
- [Vue.js: `<script setup>`](https://vuejs.org/api/sfc-script-setup.html): đối chiếu cơ chế và lợi ích của `<script setup>` ở mục 3.3.

Bài tiếp theo: **02. Cú pháp Template (`template syntax`)**. Nâng cao (tuỳ chọn): tạo plugin và tuỳ chỉnh app instance nâng cao, xem Part D.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/02-template-syntax.md
````markdown
---
title: "Cú pháp Template: Interpolation, v-bind (:), biểu thức và Directive"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 2
goals:
  - "Hiểu cách Vue gắn dữ liệu từ <script setup> vào HTML thông qua cú pháp template."
  - "Biết dùng {{ }} để hiển thị văn bản, v-bind (:) cho thuộc tính HTML và nắm cấu trúc một directive."
  - "Phân biệt được biểu thức (expression) hợp lệ với câu lệnh (statement) trong template."
docs:
  - label: "Vue.js: Template Syntax"
    url: "https://vuejs.org/guide/essentials/template-syntax.html"
  - label: "Vue.js: Class and Style Bindings"
    url: "https://vuejs.org/guide/essentials/class-and-style.html"
quiz:
  - question: "Cú pháp nào đúng để gắn biến avatarUrl vào thuộc tính src của thẻ <img>?"
    options: ["<img src=\"{{ avatarUrl }}\">", "<img :src=\"avatarUrl\">", "<img src=\"avatarUrl\">", "<img v-text:src=\"avatarUrl\">"]
    answer: 1
    explanation: "Dấu {{ }} không dùng được bên trong thuộc tính HTML. Phải dùng v-bind:src hoặc viết tắt :src."
  - question: "Điều gì xảy ra nếu bạn viết {{ if (isReady) { return 'OK' } }} trong <template>?"
    options: ["Hiển thị chữ OK khi isReady là true", "Hiển thị chuỗi rỗng", "Báo lỗi biên dịch vì if là câu lệnh (statement), không phải biểu thức (expression)", "Tự động chuyển thành toán tử ba ngôi"]
    answer: 2
    explanation: "Template Vue chỉ chấp nhận một biểu thức JS duy nhất trả về giá trị (ví dụ: isReady ? 'OK' : 'Loading'), không nhận if hoặc khai báo biến."
  - question: "Khi nút bấm có thuộc tính :disabled=\"isSubmitting\" và isSubmitting là false, thẻ <button> trên DOM thực tế sẽ ra sao?"
    options: ["Có thuộc tính disabled=\"false\"", "Không có thuộc tính disabled trên thẻ", "Bị ẩn khỏi màn hình", "Báo lỗi kiểu TypeScript"]
    answer: 1
    explanation: "Với boolean attribute như disabled, Vue sẽ bỏ hẳn thuộc tính khỏi DOM khi giá trị là false (hoặc null/undefined)."
---

## 1. Mục tiêu bài học

- **Hiểu** cách Vue liên kết dữ liệu trong `<script setup lang="ts">` với thẻ HTML trong `<template>`.
- **Biết** dùng `{{ }}` cho văn bản, `v-bind` (viết tắt `:`) cho thuộc tính và đọc đúng cấu trúc của một *directive*.
- **Phân biệt** được biểu thức JS hợp lệ với câu lệnh bị cấm bên trong template.

## 2. Giải thích

### Template Syntax là gì?

Ở bài 01, bạn đã thấy file `.vue` có thẻ `<template>` trông gần giống HTML thường. Điểm khác biệt là template của Vue cho phép bạn "cắm" dữ liệu JavaScript/TypeScript trực tiếp vào HTML để giao diện luôn khớp với dữ liệu.

Hãy tưởng tượng một **mẫu giấy in hoá đơn có sẵn ô trống**. Tiêu đề cửa hàng và đường kẻ là cố định (HTML thường). Những ô trống như *Tên khách hàng*, *Tổng tiền*, hay *Đóng dấu Đã thanh toán* là chỗ để phần mềm tự điền thông tin thật vào đúng vị trí (biến trong `<script setup>`). Cú pháp template chính là cách bạn đánh dấu các "ô trống" đó trên HTML.

### Vì sao cần `:` (`v-bind`) thay vì dùng `{{ }}` ở mọi nơi?

Dấu `{{ ... }}` chỉ dùng được **bên trong nội dung văn bản** giữa thẻ mở và thẻ đóng (ví dụ `<h1>{{ title }}</h1>`). Với **thuộc tính HTML** (như `href`, `src`, `disabled`, `class`), trình duyệt sẽ không hiểu nếu bạn viết `href="{{ url }}"`. Vì vậy Vue cung cấp *directive* `v-bind` — và trong dự án thật hầu như ai cũng dùng dạng viết tắt là dấu hai chấm `:`.

### Biểu thức (Expression) và Câu lệnh (Statement)

Bên trong `{{ }}` và giá trị của directive (`:href="..."`), Vue chỉ nhận **một biểu thức duy nhất** (đoạn code tính ra được một giá trị, có thể đứng sau dấu `return`). Bạn không thể viết khai báo biến (`const x = 1`) hay câu lệnh `if (...)` trực tiếp trong template; thay vào đó hãy dùng toán tử ba ngôi `condition ? a : b` hoặc gọi hàm.

> Lưu ý bảo mật: Vue tự escape văn bản trong `{{ }}` để chống tấn công XSS. Nếu bắt buộc hiển thị HTML thô (`v-html`), chỉ dùng với nguồn tin cậy tuyệt đối — tuyệt đối không dùng với dữ liệu người dùng nhập.

## 3. Cú pháp

### 3.1. Hiển thị văn bản với `{{ ... }}` (Text Interpolation)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag>{{ <expression> }}</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<tag>` | Bất kỳ thẻ HTML hợp lệ nào (`p`, `h1`, `span`...) | Có | thẻ HTML |
| `{{ ... }}` | Đánh dấu vị trí Vue chèn giá trị dạng text (*mustache*) | Có | cú pháp Vue |
| `<expression>` | Biến hoặc một biểu thức JS/TS trả về giá trị | Có | biến, phép tính, ternary, lời gọi hàm |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
const userName = 'Leanne'
</script>

<template>
  <p>Hello, {{ userName }}</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị biểu thức và trạng thái Todo)

```vue
<script setup lang="ts">
const todoTitle = 'Learn Vue Template Syntax'
const isDone = true
</script>

<template>
  <div>
    <h3>{{ todoTitle.toUpperCase() }}</h3>
    <!-- Toán tử ba ngôi hợp lệ vì trả về một giá trị -->
    <p>Status: {{ isDone ? 'Completed' : 'Pending' }}</p>
  </div>
</template>
```

### 3.2. Gắn thuộc tính HTML bằng `v-bind` (viết tắt `:`)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag :<attrName>="<expression>" />
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `:` (viết tắt `v-bind:`) | Báo cho Vue đây là thuộc tính động, không phải chuỗi tĩnh | Có | `:` hoặc `v-bind:` |
| `<attrName>` | Tên thuộc tính HTML (`href`, `src`, `disabled`, `id`, `class`...) | Có | tên attribute |
| `<expression>` | Biểu thức JS/TS cung cấp giá trị cho thuộc tính | Có | `string`, `boolean`, `object`, `array` |

**Đọc từ trái sang phải**

```
<button :disabled="isSubmitting">Save</button>
│       ││         └─ biểu thức TS (nếu false thì bỏ hẳn thuộc tính disabled)
│       │└─ tên thuộc tính HTML cần bind động
│       └─ viết tắt của v-bind:
└─ thẻ HTML
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
const docsUrl = 'https://vuejs.org/guide/essentials/template-syntax.html'
const isDisabled = false
</script>

<template>
  <a :href="docsUrl" target="_blank" rel="noopener noreferrer">Open Docs</a>
  <button :disabled="isDisabled">Submit</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (thẻ Post có class động theo trạng thái)

```vue
<script setup lang="ts">
interface Post {
  id: number
  title: string
  published: boolean
}

const post: Post = { id: 10, title: 'Intro to Vue 3', published: true }
const isSubmitting = false
</script>

<template>
  <article :id="`post-${post.id}`" :class="{ 'is-published': post.published }">
    <h3>{{ post.title }}</h3>
    <button :disabled="isSubmitting">Edit</button>
  </article>
</template>
```

> **Mẹo Vue 3.4+ (viết tắt trùng tên):** khi tên thuộc tính trùng tên biến, bạn có thể viết gọn `:id` thay cho `:id="id"`.

### 3.3. Cấu trúc chung của một Directive

*Directive* là các thuộc tính đặc biệt bắt đầu bằng `v-` (như `v-bind`, `v-if`, `v-for`, `v-on`) để gắn hành vi phản ứng lên DOM.

**Lớp 1. Cú pháp tổng quát**

```vue
<tag v-<name>:<argument>.<modifier>="<value>" />
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `v-<name>` | Tên directive (`v-bind`, `v-on`, `v-if`...) | Có | directive của Vue |
| `:<argument>` | Đối số chỉ định tác động lên gì (ví dụ `:href`, `:click`) | Tuỳ directive | chuỗi/sự kiện |
| `.<modifier>` | Hậu tố đổi hành vi nhỏ (ví dụ `.prevent` chặn reload form) | Không | modifier hợp lệ |
| `"<value>"` | Biểu thức JS/TS gắn với directive | Tuỳ directive | biểu thức |

> Ghi chú: Với `v-on:` bạn có thể viết tắt là `@` (ví dụ `@click="handleClick"`), sẽ học kỹ ở bài 06. Với thuộc tính động kiểu `:[attrName]`, xem thêm trong tài liệu chính chủ.

**Lớp 3. Ví dụ cụ thể** (kết hợp `v-bind` và `v-on` trên form tạo Todo)

```vue
<script setup lang="ts">
const submitLabel = 'Create Todo'
function handleSubmit() {
  console.log('Form submitted')
}
</script>

<template>
  <!-- v-on:submit.prevent viết tắt thành @submit.prevent -->
  <form @submit.prevent="handleSubmit">
    <button type="submit" :aria-label="submitLabel">{{ submitLabel }}</button>
  </form>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `{{ }}` bên trong thuộc tính HTML

```vue
<!-- ❌ Sai: trình duyệt hiểu literal là chuỗi "{{ avatarUrl }}" -->
<img src="{{ avatarUrl }}" alt="User avatar" />

<!-- ✅ Đúng: dùng v-bind viết tắt `:` -->
<img :src="avatarUrl" alt="User avatar" />
```

**Vì sao:** Mustache `{{ }}` chỉ hoạt động cho nội dung text bên ngoài thẻ mở; mọi attribute động phải dùng `:` (`v-bind`).

### Lỗi 2. Quên dấu `:` trước attribute nên truyền nhầm chuỗi tĩnh

```vue
<!-- ❌ Sai: HTML nhận chuỗi "isDisabled" (luôn truthy → nút bị khoá mãi mãi) -->
<button disabled="isDisabled">Save</button>

<!-- ✅ Đúng: Vue đọc giá trị boolean của biến isDisabled -->
<button :disabled="isDisabled">Save</button>
```

**Vì sao:** Không có dấu `:`, Vue coi phần trong ngoặc kép là text thuần, không phải biến TypeScript.

### Lỗi 3. Viết câu lệnh `if` hoặc khai báo biến trong `{{ }}`

```vue
<!-- ❌ Sai: if là statement, không phải expression -->
<p>{{ if (count > 0) { 'Has items' } }}</p>

<!-- ✅ Đúng: dùng toán tử ba ngôi -->
<p>{{ count > 0 ? 'Has items' : 'Empty' }}</p>
```

**Vì sao:** Mỗi `{{ }}` chỉ được phép chứa một biểu thức duy nhất tính ra được giá trị.

### Lỗi 4. Lạm dụng `v-html` với dữ liệu từ người dùng

```vue
<!-- ❌ Nguy hiểm: có thể bị tấn công XSS nếu bio chứa thẻ <script> -->
<div v-html="user.bio"></div>

<!-- ✅ An toàn: Vue tự escape HTML đặc biệt -->
<div>{{ user.bio }}</div>
```

**Vì sao:** `v-html` chèn thẳng HTML thô vào DOM mà không lọc. Luôn ưu tiên `{{ }}` cho dữ liệu hiển thị thông thường.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `{{ expression }}` dùng để hiển thị văn bản động và tự escape HTML để bảo vệ khỏi XSS.
- `v-bind:attr` (viết tắt `:attr`) dùng để gắn biến/biểu thức vào thuộc tính HTML; riêng boolean attribute (`:disabled`) sẽ tự bỏ khỏi DOM khi `false`.
- Template chỉ nhận **một biểu thức** trả về giá trị (biến, phép tính, ternary, gọi hàm), không nhận câu lệnh `if`/`const`.
- Cấu trúc chung của directive là `v-name:argument.modifier="value"` (viết tắt phổ biến: `:` cho `v-bind`, `@` cho `v-on`).
- Không dùng `v-html` với dữ liệu không đáng tin cậy.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Template Syntax](https://vuejs.org/guide/essentials/template-syntax.html): đối chiếu text interpolation, attribute bindings, boolean attributes, JS expressions và cú pháp directive ở mục 2–3.
- [Vue.js: Class and Style Bindings](https://vuejs.org/guide/essentials/class-and-style.html): đối chiếu cách truyền object vào `:class` ở ví dụ thực tế mục 3.2.

Bài tiếp theo: **03. Reactivity với `ref` và `reactive`**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/03-reactivity.md
````markdown
---
title: "Reactivity với ref() và reactive()"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 3
goals:
  - "Hiểu reactivity trong Vue 3 là gì và vì sao biến JS thường không tự cập nhật giao diện."
  - "Biết khai báo state phản ứng bằng ref() (kể cả generic TypeScript) và phân biệt khi nào dùng .value."
  - "Biết cách dùng reactive() và hiểu các giới hạn khiến tài liệu Vue khuyến nghị ưu tiên ref()."
docs:
  - label: "Vue.js: Reactivity Fundamentals"
    url: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html"
quiz:
  - question: "Khi dùng const count = ref(0) trong <script setup lang=\"ts\">, bạn truy cập hoặc tăng giá trị ở đâu cần .value?"
    options: ["Chỉ trong <template>", "Trong <script setup>; còn trong <template> Vue tự mở hộp (unwrap)", "Cả trong <script setup> lẫn <template>", "Không cần .value ở đâu cả"]
    answer: 1
    explanation: "Trong <script setup>, ref là một object có thuộc tính .value. Trong <template>, Vue tự động unwrap top-level ref nên bạn chỉ cần viết {{ count }}."
  - question: "Vì sao tài liệu chính chủ Vue khuyến nghị dùng ref() làm lựa chọn mặc định thay vì reactive()?"
    options: ["ref() nhanh hơn reactive() 10 lần", "reactive() không chạy được với TypeScript", "reactive() không dùng cho kiểu nguyên thuỷ (number/string/boolean), không gán lại cả object và destructure sẽ mất reactivity", "reactive() đã bị xoá khỏi Vue 3"]
    answer: 2
    explanation: "ref() hoạt động với mọi kiểu dữ liệu, gán lại cả object an toàn (.value = newObj) và giữ được reactivity khi truyền qua composable/hàm."
  - question: "Chuyện gì xảy ra nếu bạn viết const { name } = reactive({ name: 'Leanne', age: 25 })?"
    options: ["name vẫn tự cập nhật giao diện khi user.name đổi", "Vue báo lỗi biên dịch", "name chỉ là chuỗi tĩnh 'Leanne' và mất kết nối reactivity với object gốc", "name tự động biến thành ref"]
    answer: 2
    explanation: "Destructuring một thuộc tính nguyên thuỷ ra khỏi reactive() sẽ ngắt liên kết theo dõi thay đổi của Vue."
---

## 1. Mục tiêu bài học

- **Hiểu** *reactivity* là gì và vì sao gán lại biến `let` thông thường không làm giao diện đổi theo.
- **Biết** khai báo và cập nhật state bằng `ref()` (kể cả kiểu TypeScript `ref<Type>()`) và nhớ đúng quy tắc `.value`.
- **Phân biệt** được `ref()` với `reactive()`, biết lý do tài liệu chính chủ khuyên ưu tiên `ref()`.

## 2. Giải thích

### Reactivity là gì?

Ở bài 01 và 02, các biến như `const currentUser = ...` chỉ hiển thị một lần lúc mở trang. Nếu bạn viết `let count = 0` rồi bấm nút `count++`, giá trị trong bộ nhớ có tăng nhưng **chữ trên màn hình vẫn đứng yên là `0`**. **Reactivity** là cơ chế giúp Vue "nghe lén" mỗi khi dữ liệu thay đổi và tự động vẽ lại đúng phần giao diện liên quan.

Hãy tưởng tượng một **bảng tính Excel**. Khi ô `A1` là số lượng và ô `B1` có công thức hiển thị `A1`, bạn không cần lấy bút xoá sửa tay ô `B1` mỗi khi nhập số mới vào `A1` — bảng tính tự cập nhật ngay lập tức. Một biến `ref()` hoặc `reactive()` giống như ô `A1` được Vue gắn "cảm biến"; biến `let` thường giống như tờ giấy nháp đứng ngoài bảng tính, viết thêm gì Excel cũng không hề hay biết.

### Vì sao cần `ref()` và `reactive()`?

JavaScript vốn không có cách mặc định để biết khi nào một biến nguyên thuỷ (`number`, `string`, `boolean`) bị gán lại. Vì vậy Vue bọc giá trị đó vào một object có getter/setter (với `ref()`) hoặc JavaScript `Proxy` (với `reactive()`). Khi template đọc biến, Vue ghi nhận "thành phần này đang dùng biến đó"; khi bạn đổi giá trị, Vue biết chính xác cần cập nhật chỗ nào trên DOM.

### So sánh nhanh: `ref()` vs `reactive()`

| Tiêu chí | `ref()` (Khuyến nghị mặc định) | `reactive()` |
| --- | --- | --- |
| Kiểu dữ liệu hỗ trợ | **Mọi kiểu** (`number`, `string`, `boolean`, `object`, `array`...) | Chỉ `object`, `array`, `Map`, `Set` |
| Truy cập trong `<script setup>` | Qua `.value` (ví dụ `count.value++`) | Truy cập thẳng (`state.count++`) |
| Truy cập trong `<template>` | Tự unwrap, **không** cần `.value` (`{{ count }}`) | Truy cập thẳng (`{{ state.count }}`) |
| Gán lại cả object (ví dụ kết quả API) | An toàn (`user.value = data`) | **Mất reactivity** nếu gán lại biến gốc |
| Destructure (`const { name } = ...`) | Giữ nguyên biến `ref` | **Mất reactivity** với thuộc tính nguyên thuỷ |

> **Khuyến nghị từ tài liệu chính chủ Vue:** dùng `ref()` làm cách mặc định để khai báo state phản ứng vì code nhất quán và tránh các bẫy mất reactivity của `reactive()`.

## 3. Cú pháp

### 3.1. Khai báo state phản ứng bằng `ref()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { ref } from 'vue'

const <stateName> = ref<<DataType>>(<initialValue>)
// Đọc/ghi trong <script setup>: <stateName>.value
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User | null` hoặc `Todo[]`. Nếu giá trị ban đầu đã rõ kiểu (như `0`, `''`, `false`), TypeScript tự suy luận kiểu nên bạn có thể bỏ phần generic `<DataType>`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `ref` | Hàm tạo biến phản ứng (reactive reference) từ `'vue'` | Có | hàm |
| `<stateName>` | Tên biến giữ object ref | Có | tên biến |
| `<DataType>` | Kiểu dữ liệu bên trong `.value` (*generic*) | Tuỳ chọn (nên có với `null`/mảng rỗng) | kiểu TS |
| `<initialValue>` | Giá trị khởi tạo ban đầu | Có (hoặc `undefined`) | khớp `<DataType>` |
| `.value` | Thuộc tính giữ giá trị thật khi thao tác trong `<script setup>` | Có (trong script) | `<DataType>` |

**Đọc từ trái sang phải**

```
const users = ref<User[]>([])
│     │       │   │       └─ giá trị khởi tạo: mảng rỗng
│     │       │   └─ kiểu dữ liệu bên trong users.value
│     │       └─ hàm tạo reactive ref của Vue
│     └─ tên biến state (trong script dùng users.value, trong template dùng users)
└─ khai báo hằng (chúng ta chỉ đổi users.value, không gán lại biến users)
```

**Lớp 3a. Ví dụ tối thiểu** (bộ đếm)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0) // TS tự hiểu kiểu Ref<number>

function increment() {
  count.value++
}
</script>

<template>
  <!-- Trong template KHÔNG cần viết count.value -->
  <button @click="increment">Count: {{ count }}</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (state loading và danh sách Todo có generic TS)

```vue
<script setup lang="ts">
import { ref } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const isLoading = ref(false)
const todos = ref<Todo[]>([])

function addSampleTodo() {
  todos.value.push({ id: Date.now(), title: 'Review ref()', completed: false })
}
</script>

<template>
  <div>
    <button :disabled="isLoading" @click="addSampleTodo">Add Todo</button>
    <p>Total: {{ todos.length }}</p>
  </div>
</template>
```

### 3.2. Khai báo object phản ứng bằng `reactive()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { reactive } from 'vue'

const <stateName> = reactive<<ObjectType>>({
  <keyName>: <initialValue>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `reactive` | Hàm bọc object thành `Proxy` phản ứng của Vue | Có | hàm |
| `<stateName>` | Tên biến object phản ứng | Có | tên biến |
| `<ObjectType>` | Kiểu `interface`/`type` của object | Tuỳ chọn | kiểu object TS |
| `<keyName>: <initialValue>` | Các thuộc tính ban đầu của state | Có | cặp key-value |

**Lớp 3. Ví dụ cụ thể** (nhóm dữ liệu form User)

```vue
<script setup lang="ts">
import { reactive } from 'vue'

interface UserForm {
  name: string
  email: string
}

const form = reactive<UserForm>({ name: '', email: '' })

function resetForm() {
  // Đúng: sửa từng thuộc tính trên object reactive
  form.name = ''
  form.email = ''
}
</script>

<template>
  <p>Name: {{ form.name || 'Guest' }}</p>
  <button @click="resetForm">Reset</button>
</template>
```

> **Xem thêm:** Khi làm việc với object rất lớn và chỉ cần theo dõi thay đổi ở tầng ngoài (không theo dõi sâu), xem thêm `shallowRef()` ở Part D (Nâng cao).

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.value` khi đọc/ghi `ref` trong `<script setup>`

```ts
// ❌ Sai: count là object Ref, không phải số
const count = ref(0)
count++ // Lỗi TypeScript và không tăng được giá trị

// ✅ Đúng: luôn dùng .value trong <script setup>
const count = ref(0)
count.value++
```

**Vì sao:** Bên trong JavaScript, `ref()` bọc giá trị vào một object `{ value: ... }`. Vue chỉ tự mở `.value` ở trong `<template>`.

### Lỗi 2. Dùng `reactive()` cho kiểu nguyên thuỷ

```ts
// ❌ Sai: reactive() chỉ nhận object/array/Map/Set
const isOpen = reactive(false)

// ✅ Đúng: dùng ref() cho boolean, number, string
const isOpen = ref(false)
```

**Vì sao:** Cơ chế `Proxy` của JavaScript không hoạt động trên giá trị nguyên thuỷ; `reactive()` không theo dõi được chúng.

### Lỗi 3. Gán đè cả object `reactive()`

```ts
// ❌ Sai: let state mất kết nối với Proxy gốc trên template
let user = reactive({ name: 'Leanne', email: 'a@example.com' })
user = { name: 'Ervin', email: 'b@example.com' }

// ✅ Đúng: dùng ref() nếu cần thay toàn bộ object
const user = ref({ name: 'Leanne', email: 'a@example.com' })
user.value = { name: 'Ervin', email: 'b@example.com' }
```

**Vì sao:** Khi bạn gán lại biến `user`, template vẫn đang bám vào `Proxy` cũ nên giao diện không cập nhật.

### Lỗi 4. Destructure thuộc tính ra khỏi `reactive()`

```ts
// ❌ Sai: title chỉ copy chuỗi tĩnh, đổi state.title thì biến title không đổi theo
const state = reactive({ title: 'Initial', count: 0 })
const { title } = state

// ✅ Đúng: đọc trực tiếp qua state.title (hoặc tách thành các ref riêng)
console.log(state.title)
```

**Vì sao:** Destructuring lấy giá trị thô tại thời điểm đó và cắt mất kết nối theo dõi thay đổi của `Proxy`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Reactivity** giúp Vue tự cập nhật DOM khi dữ liệu thay đổi — biến `let` thường không làm được điều này.
- Dùng `ref(initialValue)` cho mọi kiểu dữ liệu (và `ref<Type>()` khi cần khai báo rõ kiểu như `Todo[]`, `User | null`).
- Nhớ quy tắc vàng: **trong `<script setup>` dùng `.value`, trong `<template>` KHÔNG cần `.value`**.
- `reactive()` chỉ dùng được cho object/array/Map/Set và bị mất reactivity nếu gán lại cả biến hoặc destructure.
- Theo tài liệu chính chủ Vue, hãy ưu tiên **`ref()`** làm lựa chọn mặc định.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html): đối chiếu cách khai báo `ref()`, `reactive()`, tự unwrap trong template, và các giới hạn của `reactive()` ở mục 2–4.

Bài tiếp theo: **04. Computed properties và Watchers (`computed` / `watch`)**. Nâng cao (tuỳ chọn): tối ưu hiệu năng với `shallowRef`, xem Part D.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/04-computed-watch.md
````markdown
---
title: "Computed properties và Watchers (computed / watch)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 4
goals:
  - "Hiểu sự khác nhau giữa computed (giá trị dẫn xuất có cache) và watch (chạy side effect khi dữ liệu đổi)."
  - "Biết viết computed() để tính toán sạch từ state có sẵn mà không lặp lại logic trong template."
  - "Biết dùng watch() đúng cách để phản ứng khi một ref hoặc getter thay đổi."
docs:
  - label: "Vue.js: Computed Properties"
    url: "https://vuejs.org/guide/essentials/computed.html"
  - label: "Vue.js: Watchers"
    url: "https://vuejs.org/guide/essentials/watchers.html"
quiz:
  - question: "Ưu điểm chính của computed() so với việc gọi một hàm bình thường trong <template> là gì?"
    options: ["computed() gọi được API bất đồng bộ", "computed() tự cache kết quả và chỉ tính lại khi dữ liệu phụ thuộc thay đổi", "computed() tự động lưu kết quả vào localStorage", "computed() không cần dùng .value trong <script setup>"]
    answer: 1
    explanation: "Một hàm thường sẽ chạy lại mỗi lần component re-render, còn computed() nhớ (cache) kết quả cho tới khi dependency thay đổi."
  - question: "Tình huống nào sau đây nên dùng watch() thay vì computed()?"
    options: ["Tính tổng tiền giỏ hàng từ mảng items", "Lọc danh sách todos chưa hoàn thành", "Gọi lại API tìm kiếm user mỗi khi searchQuery thay đổi", "Ghép firstName và lastName thành fullName"]
    answer: 2
    explanation: "computed() chỉ dùng để tính ra giá trị mới (không side effect). Gọi API, ghi log hay thao tác DOM là side effect — dùng watch()."
  - question: "Mặc định, callback của watch(source, callback) có chạy ngay lúc component vừa khởi tạo không?"
    options: ["Có, luôn chạy ngay lần đầu", "Không, nó chỉ chạy khi source thay đổi (trừ khi thêm { immediate: true })", "Chỉ chạy khi source là object", "Chỉ chạy trên production"]
    answer: 1
    explanation: "watch() mặc định là lazy: chỉ chạy khi dữ liệu theo dõi đổi giá trị. Truyền { immediate: true } nếu muốn chạy ngay lần đầu."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào nên dùng `computed()` (tính giá trị dẫn xuất) và khi nào nên dùng `watch()` (thực hiện *side effect*).
- **Biết** viết `computed()` có cache và suy luận đúng kiểu TypeScript để làm gọn `<template>`.
- **Biết** dùng `watch()` để lắng nghe một `ref` hoặc getter thay đổi (kể cả tuỳ chọn `immediate`).

## 2. Giải thích

### Vì sao cần `computed()` và `watch()`?

Khi giao diện phức tạp dần, bạn sẽ thường gặp hai nhu cầu khác hẳn nhau. Thứ nhất là **tính ra một giá trị mới từ state sẵn có** (ví dụ: số lượng Todo chưa xong, danh sách User sau khi lọc theo từ khoá). Thứ hai là **làm một hành động phụ** (*side effect*) mỗi khi state đổi (ví dụ: người dùng gõ từ khoá tìm kiếm thì gọi API mới).

Hãy tưởng tượng một **quán cà phê**. `computed()` giống như **tổng tiền ghi trên bảng điện tử**: khi khách thêm hoặc bớt món, máy tự cộng lại và giữ nguyên con số đó để mọi người nhìn — dù 10 người hỏi lại "bao nhiêu tiền?", thu ngân không cần bấm máy tính lại từ đầu. Còn `watch()` giống như **chuông báo cho pha chế**: mỗi khi đơn hàng đổi trạng thái sang "Đã đặt", chuông reo để người pha chế đi làm việc khác (pha nước, in hoá đơn, gửi thông báo).

### So sánh nhanh: `computed()` vs `watch()`

| Tiêu chí | `computed()` | `watch()` |
| --- | --- | --- |
| Mục đích chính | Tính ra **giá trị mới** từ state có sẵn | Chạy **hành động phụ** (*side effect*) khi state đổi |
| Có cache không? | **Có** (chỉ tính lại khi dependency đổi) | Không |
| Có `return` giá trị không? | **Bắt buộc** trả về giá trị | Không cần `return` |
| Gọi API / sửa state khác? | **Không nên** (phải thuần khiết) | **Đúng chỗ** |
| Dùng trong `<template>`? | Dùng như `ref` (tự unwrap `.value`) | Không hiển thị trực tiếp |

> Ghi chú: Trong tài liệu chính chủ Vue còn có *writable computed*, `watchEffect()`, `deep: true` và cơ chế cleanup watcher (`onWatcherCleanup`). Đây là nhóm ít dùng hằng ngày hơn — xem thêm ở tài liệu chính chủ khi gặp bài toán cần tới.

## 3. Cú pháp

### 3.1. Tạo giá trị dẫn xuất bằng `computed()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { computed } from 'vue'

const <computedName> = computed(() => {
  return <derivedExpression>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `computed` | Hàm tạo giá trị dẫn xuất có cache từ `'vue'` | Có | hàm |
| `<computedName>` | Tên biến kết quả (dùng `.value` trong script, dùng thẳng trong template) | Có | `ComputedRef<T>` |
| `() => { ... }` | Hàm getter thuần khiết, **không** sửa state bên ngoài | Có | hàm |
| `<derivedExpression>` | Giá trị được tính toán từ các `ref`/`reactive` | Có | kiểu `T` bất kỳ |

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { computed, ref } from 'vue'

const firstName = ref('Leanne')
const lastName = ref('Graham')

// TS tự suy luận kiểu ComputedRef<string>
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
console.log(fullName.value) // 'Leanne Graham'
```

**Lớp 3b. Ví dụ thực tế** (lọc danh sách Todo và đếm việc chưa xong)

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const todos = ref<Todo[]>([
  { id: 1, title: 'Learn ref', completed: true },
  { id: 2, title: 'Learn computed', completed: false },
])

const pendingCount = computed(
  () => todos.value.filter((todo) => !todo.completed).length,
)
</script>

<template>
  <p>Remaining tasks: {{ pendingCount }}</p>
</template>
```

### 3.2. Theo dõi thay đổi bằng `watch()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { watch } from 'vue'

watch(
  <sourceRefOrGetter>,
  (<newValue>, <oldValue>) => {
    <sideEffectCode>
  },
  { immediate: <isImmediate> },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `watch` | Hàm theo dõi thay đổi dữ liệu từ `'vue'` | Có | hàm |
| `<sourceRefOrGetter>` | Một `ref` (ví dụ `searchQuery`) hoặc getter function `() => user.value.id` | Có | `Ref` hoặc hàm getter |
| `<newValue>` / `<oldValue>` | Giá trị mới và cũ của nguồn được theo dõi | `<oldValue>` tuỳ chọn | khớp kiểu nguồn |
| `<sideEffectCode>` | Công việc chạy khi dữ liệu đổi (gọi API, log, cập nhật state...) | Có | khối lệnh |
| `{ immediate: <isImmediate> }` | Nếu `true`, callback chạy ngay cả lần đầu lúc component mount | Tuỳ chọn (mặc định `false`) | `boolean` |

**Đọc từ trái sang phải**

```
watch(searchQuery, (newQuery) => { fetchUsers(newQuery) }, { immediate: true })
│     │            │               │                       └─ chạy ngay 1 lần khi mount
│     │            │               └─ hành động phụ khi từ khoá đổi
│     │            └─ callback nhận giá trị mới
│     └─ nguồn cần theo dõi (phải là ref, reactive, getter, hoặc mảng các nguồn)
└─ hàm đăng ký watcher của Vue
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { ref, watch } from 'vue'

const searchQuery = ref('')

watch(searchQuery, (newVal, oldVal) => {
  console.log(`Changed from "${oldVal}" to "${newVal}"`)
})
```

**Lớp 3b. Ví dụ thực tế** (theo dõi `userId` để tải lại chi tiết User)

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'

const selectedUserId = ref(1)
const statusText = ref('Idle')

// Chạy ngay lần đầu khi mở trang và mỗi khi selectedUserId đổi
watch(
  selectedUserId,
  (id) => {
    statusText.value = `Loading user #${id}...`
    // Ở bài Axios + Pinia, bạn sẽ gọi fetchUser(id) tại đây
  },
  { immediate: true },
)
</script>

<template>
  <button @click="selectedUserId++">Next User</button>
  <p>{{ statusText }}</p>
</template>
```

> **Lưu ý:** Không thể truyền trực tiếp thuộc tính nguyên thuỷ của `reactive` kiểu `watch(state.id, ...)` — hãy bọc trong hàm getter `watch(() => state.id, ...)`.

## 4. Lỗi thường gặp

### Lỗi 1. Thực hiện side effect hoặc sửa state bên trong `computed()`

```ts
// ❌ Sai: computed không được thay đổi state khác hay gọi API
const total = computed(() => {
  hasChanged.value = true // side effect!
  return price.value * qty.value
})

// ✅ Đúng: computed chỉ tính toán và return giá trị
const total = computed(() => price.value * qty.value)
```

**Vì sao:** `computed()` phải là hàm thuần khiết chỉ phụ thuộc vào đầu vào và trả kết quả; sửa state trong đó dễ gây vòng lặp cập nhật vô tận.

### Lỗi 2. Cố tình gán lại giá trị cho `computed()`

```ts
// ❌ Sai: computed mặc định là chỉ đọc (read-only)
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
fullName.value = 'Ervin Howell' // Cảnh báo runtime & lỗi TS

// ✅ Đúng: cập nhật state gốc mà computed đang phụ thuộc
firstName.value = 'Ervin'
lastName.value = 'Howell'
```

**Vì sao:** Giá trị của `computed()` được sinh ra từ state nguồn; muốn đổi kết quả thì sửa nguồn.

### Lỗi 3. Truyền nhầm `ref.value` vào `watch()`

```ts
// ❌ Sai: searchQuery.value chỉ là chuỗi tĩnh '' tại lúc đăng ký
watch(searchQuery.value, (val) => {
  console.log(val)
})

// ✅ Đúng: truyền chính ref searchQuery
watch(searchQuery, (val) => {
  console.log(val)
})
```

**Vì sao:** `watch()` cần đối tượng phản ứng (`ref` hoặc hàm getter) để lắng nghe thay đổi, không phải một giá trị chuỗi/số chết.

### Lỗi 4. Dùng `watch()` cho việc `computed()` làm gọn hơn nhiều

```ts
// ❌ Rườm rà: tự đồng bộ biến phụ bằng watch
const fullName = ref('')
watch([firstName, lastName], () => {
  fullName.value = `${firstName.value} ${lastName.value}`
}, { immediate: true })

// ✅ Gọn và có cache: dùng computed()
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
```

**Vì sao:** Khi bạn chỉ muốn tạo một giá trị dẫn xuất từ state khác, `computed()` ngắn hơn, dễ đọc hơn và tránh lỗi lệch dữ liệu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `computed()` để tính **giá trị mới** từ state có sẵn: có **cache**, không side effect, mặc định read-only.
- Dùng `watch()` khi cần chạy **side effect** (gọi API, ghi log, cập nhật state khác) mỗi khi dữ liệu thay đổi.
- `watch()` mặc định chỉ chạy khi dữ liệu đổi; thêm `{ immediate: true }` để chạy ngay lần đầu.
- Luôn truyền **chính `ref`** hoặc **hàm getter** `() => obj.prop` vào `watch()`, không truyền giá trị nguyên thuỷ rời.
- Quy tắc nhanh: "tính ra biến để hiển thị → `computed`; làm một hành động phụ → `watch`".

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Computed Properties](https://vuejs.org/guide/essentials/computed.html): đối chiếu cơ chế cache, so sánh với method và nguyên tắc hàm thuần khiết ở mục 2–4.
- [Vue.js: Watchers](https://vuejs.org/guide/essentials/watchers.html): đối chiếu nguồn theo dõi hợp lệ của `watch()` và tuỳ chọn `immediate` ở mục 3.2.

Bài tiếp theo: **05. Render có điều kiện và render danh sách (`v-if` / `v-for`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/05-conditional-list.md
````markdown
---
title: "Render có điều kiện và danh sách (v-if / v-show / v-for)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 5
goals:
  - "Hiểu sự khác nhau giữa v-if (thêm/xoá khỏi DOM) và v-show (ẩn bằng CSS display: none)."
  - "Biết hiển thị các trạng thái loading, error, empty và dữ liệu bằng v-if / v-else-if / v-else."
  - "Biết lặp mảng bằng v-for kèm :key duy nhất và tránh đặt v-if chung thẻ với v-for."
docs:
  - label: "Vue.js: Conditional Rendering"
    url: "https://vuejs.org/guide/essentials/conditional.html"
  - label: "Vue.js: List Rendering"
    url: "https://vuejs.org/guide/essentials/list.html"
quiz:
  - question: "Khác biệt chính giữa v-if và v-show khi điều kiện là false là gì?"
    options: ["v-show xoá phần tử khỏi DOM, v-if ẩn bằng CSS", "v-if không render phần tử ra DOM, còn v-show vẫn render và đặt display: none", "Không có khác biệt nào", "v-show chỉ dùng được trên thẻ <template>"]
    answer: 1
    explanation: "v-if là conditional rendering thật (tốn công khi bật/tắt liên tục), còn v-show chỉ bật/tắt CSS display (phù hợp phần tử đổi trạng thái thường xuyên)."
  - question: "Vì sao Vue khuyến nghị KHÔNG đặt v-if và v-for trên cùng một thẻ HTML?"
    options: ["Vue 3 không hỗ trợ hai directive cùng lúc", "v-if được ưu tiên chạy TRƯỚC v-for nên không truy cập được biến item của vòng lặp", "v-for làm mất style scoped", "Làm chậm Vite dev server"]
    answer: 1
    explanation: "Trong Vue 3, v-if có độ ưu tiên cao hơn v-for, nên điều kiện v-if sẽ báo lỗi vì chưa có biến của v-for. Hãy lọc mảng bằng computed() hoặc bọc <template v-for>."
  - question: "Giá trị nào tốt nhất để truyền vào :key khi lặp danh sách User từ API?"
    options: ["index của mảng", "Math.random()", "user.id duy nhất và ổn định", "user.name"]
    answer: 2
    explanation: ":key phải duy nhất và gắn cố định với từng phần tử dữ liệu (như user.id) để Vue tái sử dụng và cập nhật đúng DOM khi thêm, xoá, sắp xếp."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào dùng `v-if` (thêm/xoá DOM theo điều kiện) và khi nào dùng `v-show` (ẩn/hiện bằng CSS).
- **Biết** trình bày các trạng thái `loading` / `error` / `empty` / có dữ liệu bằng `v-if`, `v-else-if`, `v-else`.
- **Biết** render danh sách bằng `v-for` kèm `:key` duy nhất và nắm quy tắc tách `v-if` khỏi `v-for`.

## 2. Giải thích

### Render có điều kiện và render danh sách là gì?

Trong thực tế, hầu như màn hình nào cũng cần trả lời hai câu hỏi: **"lúc này nên hiện khối nào?"** (đang tải thì hiện vòng xoay loading, lỗi thì hiện thông báo đỏ, rỗng thì báo "Chưa có dữ liệu") và **"làm sao in ra cả danh sách?"** (10 người dùng, 20 bài viết, 50 công việc Todo).

Hãy tưởng tượng một **sân khấu kịch**. Dùng `v-if` giống như **dựng và dỡ đạo cụ**: cảnh nào không diễn thì tháo hẳn khỏi sân khấu cho gọn nhẹ; khi nào cần diễn cảnh đó mới dựng lại. Dùng `v-show` giống như **kéo tấm rèm che**: đạo cụ vẫn nằm sẵn ngay đó, chỉ là khán giả tạm không thấy — nên khi cần đóng/mở liên tục thì nhanh hơn nhiều. Còn `v-for` giống như **máy in hàng loạt**: bạn chỉ đưa vào một tờ khuôn (`<li>...</li>`) và một danh sách dữ liệu, Vue tự nhân bản đúng số lượng mục cần thiết.

### Vì sao luôn cần `:key` trong `v-for`?

Khi mảng thay đổi (ví dụ bạn xoá phần tử đầu tiên hoặc sắp xếp lại), Vue cố tái sử dụng các thẻ DOM đang có để chạy nhanh. Nếu có `:key="user.id"` duy nhất, Vue biết chính xác thẻ `<li>` nào thuộc về `User` nào để di chuyển hoặc xoá đúng chỗ, không làm xáo trộn nội dung ô `<input>` hay trạng thái checkbox bên trong.

### So sánh nhanh: `v-if` vs `v-show`

| Tiêu chí | `v-if` | `v-show` |
| --- | --- | --- |
| Khi điều kiện `false` | **Không có** trong DOM | Vẫn nằm trong DOM, gắn `display: none` |
| Bật/tắt thường xuyên | Tốn công dựng/xoá hơn | Rất nhanh |
| Dùng với `<template>`? | **Có** | Không |
| Dùng với `v-else`? | **Có** | Không |
| Gợi ý dùng | State loading/error/empty, phân quyền, modal ít mở | Tab/bộ lọc bật tắt liên tục |

## 3. Cú pháp

### 3.1. Render có điều kiện với `v-if`, `v-else-if`, `v-else`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag v-if="<conditionA>">...</tag>
  <tag v-else-if="<conditionB>">...</tag>
  <tag v-else>...</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `v-if="<conditionA>"` | Chỉ render thẻ khi biểu thức trả về truthy | Có | biểu thức boolean/truthy |
| `v-else-if="<conditionB>"` | Nhánh điều kiện kế tiếp (phải nằm **ngay sau** `v-if` hoặc `v-else-if`) | Tuỳ chọn | biểu thức boolean/truthy |
| `v-else` | Nhánh mặc định khi các điều kiện trên đều sai (không nhận giá trị) | Tuỳ chọn | không có |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isLoggedIn = ref(false)
</script>

<template>
  <p v-if="isLoggedIn">Welcome back!</p>
  <p v-else>Please sign in.</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị đủ 4 trạng thái `loading` / `error` / `empty` / dữ liệu)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isLoading = ref(false)
const errorMessage = ref('')
const todos = ref<string[]>(['Read Vue docs'])
</script>

<template>
  <p v-if="isLoading">Loading todos...</p>
  <p v-else-if="errorMessage">Error: {{ errorMessage }}</p>
  <p v-else-if="todos.length === 0">No todos yet.</p>
  <p v-else>Loaded {{ todos.length }} todo(s).</p>
</template>
```

### 3.2. Render danh sách bằng `v-for` và `:key`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag v-for="(<item>, <index>) in <items>" :key="<item>.<uniqueId>">
    {{ <item>.<field> }}
  </tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<item>` | Tên biến đại diện cho từng phần tử trong vòng lặp | Có | biến tạm trong template |
| `<index>` | Vị trí `0, 1, 2...` trong mảng (có thể bỏ nếu không dùng) | Tuỳ chọn | `number` |
| `in <items>` | Mảng phản ứng hoặc `computed` cần lặp | Có | mảng (`T[]`) |
| `:key="<item>.<uniqueId>"` | Định danh duy nhất và ổn định của phần tử (thường là `id`) | **Rất nên có** | `string \| number` |

**Đọc từ trái sang phải**

```
<li v-for="todo in activeTodos" :key="todo.id">{{ todo.title }}</li>
│   │      │    │  │            │              └─ nội dung hiển thị mỗi dòng
│   │      │    │  │            └─ khoá duy nhất giúp Vue theo dõi đúng phần tử
│   │      │    │  └─ danh sách đã lọc (computed)
│   │      │    └─ từ khoá phân cách (có thể dùng `of`)
│   │      └─ tên biến đại diện cho 1 Todo
│   └─ directive lặp danh sách
└─ thẻ được nhân bản theo số phần tử
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { ref } from 'vue'

const tags = ref(['vue', 'typescript', 'vite'])
</script>

<template>
  <ul>
    <li v-for="tag in tags" :key="tag">{{ tag }}</li>
  </ul>
</template>
```

**Lớp 3b. Ví dụ thực tế** (lọc mảng bằng `computed` rồi render danh sách User)

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

interface User {
  id: number
  name: string
  active: boolean
}

const users = ref<User[]>([
  { id: 1, name: 'Leanne Graham', active: true },
  { id: 2, name: 'Ervin Howell', active: false },
])

const activeUsers = computed(() => users.value.filter((u) => u.active))
</script>

<template>
  <ul>
    <li v-for="user in activeUsers" :key="user.id">
      {{ user.name }}
    </li>
  </ul>
</template>
```

> Ghi chú: `v-for` còn hỗ trợ lặp qua thuộc tính object (`v-for="(value, key) in obj"`) và lặp theo số (`v-for="n in 5"`). Đây là nhóm ít dùng hơn — xem thêm trong tài liệu `List Rendering`.

## 4. Lỗi thường gặp

### Lỗi 1. Đặt `v-if` và `v-for` trên cùng một thẻ

```vue
<!-- ❌ Sai: trong Vue 3, v-if chạy TRƯỚC v-for nên không thấy biến `todo` -->
<li v-for="todo in todos" v-if="!todo.completed" :key="todo.id">
  {{ todo.title }}
</li>

<!-- ✅ Đúng: lọc trước bằng computed() rồi mới v-for -->
<li v-for="todo in pendingTodos" :key="todo.id">
  {{ todo.title }}
</li>
```

**Vì sao:** Vue 3 ưu tiên `v-if` cao hơn `v-for`, nên khi kiểm tra `!todo.completed` biến `todo` vẫn chưa tồn tại. Lọc bằng `computed()` vừa đúng cú pháp vừa có cache.

### Lỗi 2. Thiếu `:key` hoặc dùng `Math.random()` làm key

```vue
<!-- ❌ Sai: key thay đổi mỗi lần render khiến Vue phá rồi dựng lại cả DOM -->
<li v-for="user in users" :key="Math.random()">{{ user.name }}</li>

<!-- ✅ Đúng: dùng id ổn định từ dữ liệu -->
<li v-for="user in users" :key="user.id">{{ user.name }}</li>
```

**Vì sao:** `:key` phải ổn định giữa các lần render; dùng `Math.random()` khiến mọi lợi ích tái sử dụng DOM bị mất hoàn toàn.

### Lỗi 3. Dùng `v-else` cách xa `v-if`

```vue
<!-- ❌ Sai: có thẻ <div> chen giữa v-if và v-else -->
<p v-if="isReady">Ready</p>
<div>Some spacer</div>
<p v-else>Loading...</p>

<!-- ✅ Đúng: v-else phải đứng liền kề ngay sau v-if / v-else-if -->
<p v-if="isReady">Ready</p>
<p v-else>Loading...</p>
```

**Vì sao:** Vue chỉ ghép `v-else` / `v-else-if` với phần tử anh em liền trước đó; chen thẻ khác ở giữa sẽ làm đứt chuỗi điều kiện.

### Lỗi 4. Đặt `v-show` trên thẻ `<template>`

```vue
<!-- ❌ Sai: v-show không hoạt động trên <template> -->
<template v-show="isVisible">
  <p>Hello</p>
</template>

<!-- ✅ Đúng: dùng v-if cho <template>, hoặc đặt v-show lên thẻ thật như <div> -->
<div v-show="isVisible">
  <p>Hello</p>
</div>
```

**Vì sao:** `<template>` không tạo ra thẻ HTML thật trên DOM nên không thể gắn thuộc tính CSS `display: none`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `v-if` / `v-else-if` / `v-else` thêm hoặc xoá phần tử khỏi DOM; rất hợp để xử lý trạng thái `loading` / `error` / `empty`.
- `v-show` giữ phần tử trong DOM và ẩn bằng `display: none`; phù hợp khi bật/tắt thường xuyên.
- `v-for="item in items" :key="item.id"` dùng để lặp mảng — luôn dùng `:key` duy nhất và ổn định.
- **Không** đặt `v-if` và `v-for` trên cùng một thẻ; hãy lọc mảng trước bằng `computed()`.
- `v-else` và `v-else-if` bắt buộc đứng ngay sau `v-if`; không dùng `v-show` trên `<template>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Conditional Rendering](https://vuejs.org/guide/essentials/conditional.html): đối chiếu `v-if`, `v-else-if`, `v-else`, `v-show`, dùng với `<template>` và cảnh báo `v-if` với `v-for` ở mục 2–4.
- [Vue.js: List Rendering](https://vuejs.org/guide/essentials/list.html): đối chiếu `v-for`, duy trì trạng thái bằng `:key` và lưu ý không kết hợp `v-if` với `v-for` ở mục 3.2 và mục 4.

Bài tiếp theo: **06. Xử lý sự kiện và Form (`v-on` / `v-model`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/06-events-forms.md
````markdown
---
title: "Xử lý sự kiện và Form: v-on (@) và v-model"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 6
goals:
  - "Hiểu cách lắng nghe sự kiện người dùng bằng v-on (viết tắt @) và dùng modifier .prevent / .stop."
  - "Biết đồng bộ dữ liệu hai chiều giữa form (<input>, <textarea>, <select>, checkbox) và state bằng v-model."
  - "Biết dùng modifier .trim, .number cho v-model và xử lý submit form đúng chuẩn TypeScript."
docs:
  - label: "Vue.js: Event Handling"
    url: "https://vuejs.org/guide/essentials/event-handling.html"
  - label: "Vue.js: Form Input Bindings"
    url: "https://vuejs.org/guide/essentials/forms.html"
quiz:
  - question: "Vì sao hay viết @submit.prevent=\"handleSubmit\" trên thẻ <form>?"
    options: ["Để tự động kiểm tra validation của form", "Để chặn hành vi mặc định tải lại trang (reload) của trình duyệt khi submit", "Để gửi dữ liệu lên server bằng Axios", "Để xoá trắng các ô input sau khi submit"]
    answer: 1
    explanation: ".prevent tương đương gọi event.preventDefault(). Nếu thiếu nó, trình duyệt sẽ reload toàn bộ trang khi người dùng bấm Enter hoặc nút Submit."
  - question: "Khi dùng v-model.number=\"age\" trên <input type=\"number\">, giá trị của biến age sẽ là gì nếu người dùng nhập số 25?"
    options: ["Chuỗi '25'", "Số 25 (kiểu number)", "Object { value: 25 }", "undefined"]
    answer: 1
    explanation: "Mặc định mọi input HTML trả về string. Modifier .number giúp Vue tự ép kiểu sang number khi hợp lệ."
  - question: "Chuyện gì xảy ra nếu bạn gắn v-model=\"userName\" mà quên khai báo userName bằng ref()?"
    options: ["Vue tự tạo biến ref mới", "Ô input không đồng bộ hai chiều được và gây lỗi TypeScript/runtime", "Trình duyệt tự lưu vào localStorage", "v-model vẫn chạy bình thường với biến const thường"]
    answer: 1
    explanation: "v-model cần một state phản ứng (như ref) để vừa đọc giá trị hiển thị lên input, vừa ghi ngược lại khi người dùng gõ."
---

## 1. Mục tiêu bài học

- **Hiểu** cách lắng nghe thao tác người dùng (bấm nút, gõ phím, gửi form) bằng `v-on` (viết tắt `@`).
- **Biết** dùng `v-model` để gắn kết hai chiều giữa các thẻ nhập liệu (`<input>`, `<textarea>`, `<select>`, checkbox) và `ref()`.
- **Biết** dùng các modifier thực tế như `@submit.prevent`, `.trim`, `.number` để code form gọn và ít lỗi.

## 2. Giải thích

### Event Handling và `v-model` là gì?

Mọi ứng dụng web đều cần phản hồi lại hành động của người dùng: bấm nút "Thêm Todo", gõ tên User vào ô tìm kiếm, chọn danh mục từ menu thả xuống, rồi bấm "Lưu". Trong Vue, bạn không cần gọi `addEventListener` thủ công rồi tự đọc `input.value` mỗi lần có sự kiện; bạn dùng **`@` (`v-on`)** để bắt sự kiện và **`v-model`** để đồng bộ thẳng ô nhập liệu với biến `ref()`.

Hãy tưởng tượng một **chiếc điện thoại bộ đàm hai chiều**. Dùng `:value` một chiều giống như **loa phát thanh**: bạn chỉ truyền thông tin từ code ra màn hình; người dùng gõ gì vào ô input, biến trong code không hề biết. Còn `v-model` giống như **bộ đàm hai chiều**: code đổi thì chữ trong ô input đổi theo; người dùng gõ vào ô input thì biến `ref` trong `<script setup>` cũng cập nhật ngay lập tức.

### Vì sao dùng `@submit.prevent` và `v-model` thay cho DOM thủ công?

Với JS thuần, để lấy dữ liệu của một form gồm 4 ô nhập, bạn phải gắn `id` cho từng ô, gọi `querySelector`, tự `preventDefault()` lúc submit, rồi tự chuyển chuỗi thành số hay cắt khoảng trắng thừa. Với Vue, `@submit.prevent` chặn reload trang ngay trên thẻ `<form>`, còn `v-model.trim` và `v-model.number` dọn sẵn dữ liệu trước khi đưa vào biến TypeScript.

### So sánh nhanh: `:value` vs `v-model`

| Tiêu chí | `:value` (1 chiều) | `v-model` (2 chiều) |
| --- | --- | --- |
| Hướng dữ liệu | Từ `ref` → DOM | Hai chiều: `ref` ↔ DOM |
| Khi người dùng gõ vào `<input>` | `ref` **không** tự đổi (phải tự bắt `@input`) | `ref` **tự cập nhật** ngay lập tức |
| Hỗ trợ `.trim` / `.number` | Không | **Có** |
| Dùng cho | Hiển thị chỉ đọc hoặc tự kiểm soát sự kiện riêng | Hầu hết các ô nhập trong form |

## 3. Cú pháp

### 3.1. Lắng nghe sự kiện bằng `v-on` (viết tắt `@`)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag @<eventName>.<modifier>="<handlerOrExpression>">...</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@` (viết tắt `v-on:`) | Đăng ký bộ lắng nghe sự kiện DOM | Có | `@` hoặc `v-on:` |
| `<eventName>` | Tên sự kiện DOM (`click`, `submit`, `input`, `keydown`...) | Có | tên sự kiện hợp lệ |
| `.<modifier>` | Hậu tố sửa hành vi (`.prevent`, `.stop`, `.enter`...) | Tuỳ chọn | modifier hợp lệ |
| `<handlerOrExpression>` | Tên hàm xử lý (ví dụ `handleSave`) hoặc biểu thức ngắn | Có | hàm hoặc biểu thức |

**Đọc từ trái sang phải**

```
<form @submit.prevent="handleCreateTodo">
│     ││      │        └─ hàm chạy khi form được gửi
│     ││      └─ tự gọi event.preventDefault() để không reload trang
│     │└─ lắng nghe sự kiện submit của thẻ form
│     └─ viết tắt của v-on:
└─ thẻ HTML form
```

**Lớp 3a. Ví dụ tối thiểu** (bắt sự kiện `@click` và truyền tham số)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function addStep(step: number) {
  count.value += step
}
</script>

<template>
  <button @click="addStep(2)">+2 (Count: {{ count }})</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (form thêm Todo với `@submit.prevent` và phím `@keyup.enter`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const todos = ref<string[]>([])
const draftTitle = ref('')

function handleCreateTodo() {
  if (!draftTitle.value) return
  todos.value.push(draftTitle.value)
  draftTitle.value = ''
}
</script>

<template>
  <form @submit.prevent="handleCreateTodo">
    <input v-model.trim="draftTitle" placeholder="New todo title" />
    <button type="submit">Add</button>
  </form>
</template>
```

> Ghi chú: Khi vừa cần truyền tham số riêng vừa cần đọc đối tượng `Event` gốc của trình duyệt, bạn truyền biến đặc biệt `$event`, ví dụ `@click="selectUser(user.id, $event)"`. Các modifier ít dùng hơn như `.capture`, `.self`, `.passive` có thể xem thêm trong tài liệu `Event Handling`.

### 3.2. Đồng bộ dữ liệu form bằng `v-model`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <input v-model.<modifier>="<stateRef>" />
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `v-model` | Tạo liên kết hai chiều giữa thẻ form và state | Có | directive |
| `.<modifier>` | `.trim` (cắt khoảng trắng 2 đầu), `.number` (ép số), `.lazy` (chờ `change`) | Tuỳ chọn | modifier |
| `<stateRef>` | Biến `ref()` (hoặc thuộc tính trong `reactive()`) | Có | `Ref<string \| number \| boolean>` |

**Lớp 3a. Ví dụ tối thiểu** (`<input>` và `<input type="checkbox">`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const keyword = ref('')
const onlyActive = ref(true)
</script>

<template>
  <input v-model.trim="keyword" placeholder="Search users..." />
  <label>
    <input v-model="onlyActive" type="checkbox" />
    Active only
  </label>
</template>
```

**Lớp 3b. Ví dụ thực tế** (form tạo User gồm text, number và `<select>`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const age = ref<number | undefined>(undefined)
const role = ref<'member' | 'admin'>('member')
const errorMessage = ref('')

function submitUser() {
  if (!name.value) { errorMessage.value = 'Name is required'; return }
  errorMessage.value = ''
  console.log({ name: name.value, age: age.value, role: role.value })
}
</script>
<template>
  <form @submit.prevent="submitUser">
    <input v-model.trim="name" placeholder="Full name" />
    <input v-model.number="age" type="number" placeholder="Age" />
    <select v-model="role">
      <option value="member">Member</option><option value="admin">Admin</option>
    </select>
    <p v-if="errorMessage">{{ errorMessage }}</p>
    <button type="submit">Save User</button>
  </form>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.prevent` khi lắng nghe `@submit` trên `<form>`

```vue
<!-- ❌ Sai: bấm Submit là trình duyệt tự reload lại trang, mất sạch state -->
<form @submit="submitUser">
  <button type="submit">Save</button>
</form>

<!-- ✅ Đúng: thêm .prevent để chặn reload mặc định -->
<form @submit.prevent="submitUser">
  <button type="submit">Save</button>
</form>
```

**Vì sao:** Hành vi mặc định của HTML `<form>` là gửi request thẳng lên URL hiện tại và tải lại trang.

### Lỗi 2. Dùng `{{ }}` bên trong `<textarea>` thay vì `v-model`

```vue
<!-- ❌ Sai: interpolation bên trong textarea không hoạt động trong Vue -->
<textarea>{{ postBody }}</textarea>

<!-- ✅ Đúng: dùng v-model cho textarea -->
<textarea v-model="postBody" />
```

**Vì sao:** HTML `<textarea>` không hỗ trợ nội dung reactive kiểu mustache trong Vue; luôn phải gắn bằng `v-model`.

### Lỗi 3. Truyền nhầm lời gọi hàm có `()` khi chỉ muốn truyền tên hàm

```vue
<!-- ❌ Sai: gọi hàm NGAY LẬP TỨC lúc render thay vì chờ người dùng bấm -->
<button @click="console.log('Clicked')">Click</button>

<!-- ✅ Đúng: viết tên hàm handler hoặc arrow function -->
<button @click="handleClick">Click</button>
```

**Vì sao:** Vue nhận dạng tên hàm (`handleClick`) là method handler; nếu viết biểu thức không phải hàm hoặc cần truyền tham số, chỉ dùng cho biểu thức inline ngắn như `addStep(2)`.

### Lỗi 4. Nghĩ `<input type="number">` tự trả về `number` khi không có `.number`

```vue
<!-- ❌ Hiểu nhầm: age.value thực chất nhận chuỗi '25' sau khi gõ -->
<input v-model="age" type="number" />

<!-- ✅ Đúng: thêm .number để Vue tự ép kiểu sang số -->
<input v-model.number="age" type="number" />
```

**Vì sao:** Thuộc tính `.value` của phần tử DOM `<input>` luôn có kiểu `string`; không có `.number`, phép tính `age.value + 1` sẽ nối chuỗi thành `'251'`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `@eventName` (viết tắt của `v-on:eventName`) để bắt sự kiện DOM; hay gặp nhất là `@click` và `@submit.prevent`.
- Dùng `v-model` để đồng bộ hai chiều giữa `<input>`, `<textarea>`, `<select>`, checkbox với biến `ref()`.
- Thêm `.trim` để tự cắt khoảng trắng đầu/cuối và `.number` để ép sang kiểu số cho ô nhập số.
- Không dùng `{{ }}` bên trong `<textarea>` — luôn dùng `v-model`.
- Luôn kiểm tra dữ liệu đầu vào (validation) trước khi xử lý submit trong handler.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Event Handling](https://vuejs.org/guide/essentials/event-handling.html): đối chiếu `v-on` (`@`), method vs inline handler, `$event` và event modifiers (`.prevent`, `.stop`) ở mục 3.1.
- [Vue.js: Form Input Bindings](https://vuejs.org/guide/essentials/forms.html): đối chiếu `v-model` trên input/textarea/checkbox/select và các modifier `.trim`, `.number`, `.lazy` ở mục 3.2.

Bài tiếp theo: **07. Component, Props và Emit (`defineProps` / `defineEmits`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/07-components-props-emit.md
````markdown
---
title: "Component, Props và Emit: Giao tiếp Cha ↔ Con"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 7
goals:
  - "Hiểu mô hình chia nhỏ giao diện thành component và luồng dữ liệu một chiều (props down, events up)."
  - "Biết truyền dữ liệu từ component cha xuống component con bằng defineProps()."
  - "Biết gửi sự kiện từ component con lên component cha bằng defineEmits() và lắng nghe bằng @eventName."
docs:
  - label: "Vue.js: Components Basics"
    url: "https://vuejs.org/guide/essentials/component-basics.html"
  - label: "Vue.js: Props"
    url: "https://vuejs.org/guide/components/props.html"
  - label: "Vue.js: Component Events"
    url: "https://vuejs.org/guide/components/events.html"
quiz:
  - question: "Luồng dữ liệu chuẩn giữa component Cha và component Con trong Vue là gì?"
    options: ["Props đi từ Con lên Cha, Emit đi từ Cha xuống Con", "Props đi từ Cha xuống Con, Emit sự kiện đi từ Con lên Cha", "Cả Props và Emit đều chỉ dùng trong Pinia", "Component Con tự sửa trực tiếp prop nhận từ Cha"]
    answer: 1
    explanation: "Vue tuân theo luồng dữ liệu một chiều (one-way data flow): Cha truyền dữ liệu xuống qua props, Con báo lại thay đổi lên Cha bằng emit."
  - question: "Trong <script setup lang=\"ts\">, macro nào dùng để khai báo các sự kiện mà component con có thể phát ra?"
    options: ["defineProps()", "defineEmits()", "useEmits()", "createEvent()"]
    answer: 1
    explanation: "defineEmits() là compiler macro dùng trong <script setup> để khai báo tên và tham số của các custom event."
  - question: "Điều gì xảy ra nếu component Con sửa trực tiếp giá trị prop (ví dụ props.user.name = 'New' hoặc props.count++)?"
    options: ["Vue tự động đồng bộ ngược lên Cha một cách an toàn", "Trình duyệt tự tạo prop mới", "Gây lỗi hoặc cảnh báo từ Vue vì props là chỉ đọc (read-only), làm khó lần dấu dữ liệu", "Không có tác dụng gì cả"]
    answer: 2
    explanation: "Props là chỉ đọc ở phía Con để tránh Con vô tình làm biến đổi state của Cha. Muốn đổi dữ liệu, Con hãy emit sự kiện để Cha tự cập nhật."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao cần tách màn hình lớn thành nhiều component nhỏ và nắm nguyên tắc *"props down, events up"*.
- **Biết** khai báo và truyền dữ liệu từ Cha xuống Con bằng `defineProps()`.
- **Biết** phát sự kiện từ Con lên Cha bằng `defineEmits()` và bắt lại ở Cha bằng `@eventName`.

## 2. Giải thích

### Component, Props và Emit là gì?

Khi một trang web dài hàng trăm dòng code (gồm thanh tìm kiếm, thẻ User, danh sách Todo, hộp thoại xác nhận), nhét tất cả vào `App.vue` sẽ rất khó đọc và không tái sử dụng được. Vue cho phép bạn tách mỗi khối UI thành một **component** riêng (ví dụ `UserCard.vue`, `TodoItem.vue`). Khi tách riêng như vậy, hai câu hỏi xuất hiện ngay: làm sao Cha đưa dữ liệu vào Con (**Props**), và làm sao Con báo cho Cha biết người dùng vừa bấm nút xoá (**Emit**)?

Hãy tưởng tượng mối quan hệ **Bếp trưởng (Cha) và Phụ bếp (Con)**. Bếp trưởng đưa cho phụ bếp tờ phiếu ghi món cần làm — tờ phiếu đó là **Props** (chỉ đọc: phụ bếp xem để làm theo, không được tự ý lấy bút gạch sửa thực đơn gốc). Khi phụ bếp cắt xong nguyên liệu hoặc thấy hết hàng, phụ bếp nhấn chuông báo lại cho bếp trưởng — tiếng chuông kèm lời nhắn đó là **Emit**. Mọi quyết định thay đổi dữ liệu gốc vẫn nằm ở Bếp trưởng.

### Vì sao không cho Con sửa thẳng Props của Cha?

Nếu một component Cha truyền cùng dữ liệu `user` xuống 3 component Con khác nhau và Con nào cũng tự ý sửa thẳng dữ liệu đó, khi có bug bạn sẽ không biết component nào đã làm hỏng state. Nguyên tắc **one-way data flow** (luồng dữ liệu một chiều) giữ cho ứng dụng dễ đoán và dễ sửa lỗi.

### So sánh nhanh: Props vs Emit

| Tiêu chí | Props (`defineProps`) | Emit (`defineEmits`) |
| --- | --- | --- |
| Hướng truyền | **Cha → Con** | **Con → Cha** |
| Quyền ở component Con | **Chỉ đọc** (read-only) | Phát sự kiện kèm dữ liệu (payload) |
| Cú pháp ở template Cha | `:propName="value"` | `@eventName="handler"` |
| Mục đích | Hiển thị / cấu hình component Con | Thông báo hành động người dùng lên Cha |

> Ghi chú: Với `<script setup lang="ts">`, `defineProps` và `defineEmits` là **compiler macro** — bạn dùng trực tiếp mà không cần `import`. Chi tiết nâng cao về typing TypeScript cho props/emits (như `withDefaults`) sẽ đào sâu riêng ở **bài 12**.

## 3. Cú pháp

### 3.1. Nhận dữ liệu từ Cha bằng `defineProps()`

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <propsVar> = defineProps<{
  <propName>: <PropType>
  <optionalProp>?: <OptionalType>
}>()
</script>

<template>
  <div>{{ <propsVar>.<propName> }}</div>
</template>
```

> `<PropType>` là chỗ trống, thay bằng kiểu thật như `string`, `number` hoặc `User`. Trong `<template>`, bạn có thể viết gọn `{{ <propName> }}` hoặc `{{ props.<propName> }}`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineProps<...>()` | Macro khai báo các prop component Con nhận từ Cha | Có | compiler macro |
| `<propsVar>` | Tên biến (thường đặt `props`) để đọc prop trong `<script setup>` | Tuỳ chọn (nếu chỉ dùng ở template thì không cần gán biến) | object chỉ đọc |
| `<propName>: <PropType>` | Tên prop và kiểu dữ liệu TypeScript bắt buộc Cha phải truyền | Có | cặp tên: kiểu |
| `<optionalProp>?` | Dấu `?` đánh dấu prop tuỳ chọn (Cha có thể bỏ qua) | Tuỳ chọn | thuộc tính optional |

**Đọc từ trái sang phải**

```
const props = defineProps<{ user: User; compact?: boolean }>()
│     │       │             │           └─ prop tuỳ chọn kiểu boolean
│     │       │             └─ prop bắt buộc tên user, kiểu User
│     │       └─ macro khai báo props (không cần import)
│     └─ biến giữ các props để đọc trong script (props.user)
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (component `StatusBadge.vue`)

```vue
<!-- src/components/StatusBadge.vue -->
<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <span class="badge">{{ label }}</span>
</template>
```

**Lớp 3b. Ví dụ thực tế** (component Cha truyền `User` xuống `UserCard.vue`)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User {
  id: number
  name: string
  email: string
}

defineProps<{ user: User }>()
</script>

<template>
  <article>
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
  </article>
</template>
```

### 3.2. Gửi sự kiện lên Cha bằng `defineEmits()`

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <emitFn> = defineEmits<{
  <eventName>: [<payloadName>: <PayloadType>]
}>()

function <triggerHandler>(<arg>: <PayloadType>) {
  <emitFn>('<eventName>', <arg>)
}
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineEmits<...>()` | Macro khai báo danh sách sự kiện Con được phép phát | Có | compiler macro |
| `<emitFn>` | Tên hàm để gọi phát sự kiện (thường đặt là `emit`) | Có | hàm |
| `<eventName>` | Tên sự kiện (dùng camelCase trong script, ví dụ `removeTodo`) | Có | tên event |
| `[<payloadName>: <PayloadType>]` | Danh sách tham số gửi kèm theo sự kiện (có thể `[]` nếu không gửi gì) | Có (trong TS type) | tuple tham số |

**Lớp 3a. Ví dụ tối thiểu** (nút bấm báo sự kiện `close`)

```vue
<!-- src/components/CloseButton.vue -->
<script setup lang="ts">
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <button @click="emit('close')">Close</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (`TodoItem.vue` nhận `todo` qua prop và phát `remove` kèm `id` lên `App.vue`)

```vue
<!-- src/components/TodoItem.vue -->
<script setup lang="ts">
interface Todo { id: number; title: string }

defineProps<{ todo: Todo }>()
const emit = defineEmits<{ remove: [id: number] }>()
</script>

<template>
  <li>
    <span>{{ todo.title }}</span>
    <button @click="emit('remove', todo.id)">Delete</button>
  </li>
</template>
```

Ở component Cha (`App.vue`), bạn dùng `TodoItem` như sau:

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './components/TodoItem.vue'

const todos = ref([{ id: 1, title: 'Learn props and emit' }])

function handleRemove(id: number) {
  todos.value = todos.value.filter((item) => item.id !== id)
}
</script>

<template>
  <ul>
    <TodoItem v-for="t in todos" :key="t.id" :todo="t" @remove="handleRemove" />
  </ul>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Sửa trực tiếp giá trị prop trong component Con

```ts
// ❌ Sai: props là chỉ đọc, không được gán lại
const props = defineProps<{ count: number }>()
props.count++

// ✅ Đúng: phát sự kiện để component Cha tự tăng count
const emit = defineEmits<{ increment: [] }>()
emit('increment')
```

**Vì sao:** Props tuân theo luồng một chiều từ Cha xuống Con. Nếu Con tự sửa prop, dữ liệu giữa Cha và Con bị lệch và Vue sẽ cảnh báo.

### Lỗi 2. Quên dấu `:` khi truyền dữ liệu động (số, boolean, object) vào prop

```vue
<!-- ❌ Sai: truyền chuỗi "1" thay vì số 1, hoặc chuỗi "false" (truthy) -->
<UserCard user-id="1" is-compact="false" />

<!-- ✅ Đúng: dùng v-bind `:` để truyền đúng kiểu number / boolean / object -->
<UserCard :user-id="1" :is-compact="false" />
```

**Vì sao:** Không có dấu `:`, HTML luôn coi giá trị trong ngoặc kép là `string`.

### Lỗi 3. Phát sự kiện chưa khai báo hoặc sai tên ở `defineEmits`

```ts
// ❌ Sai: khai báo 'delete' nhưng lại gọi emit('remove')
const emit = defineEmits<{ delete: [id: number] }>()
emit('remove', 1) // Lỗi TypeScript và Cha không nhận được

// ✅ Đúng: tên sự kiện khi gọi emit() phải khớp với defineEmits
const emit = defineEmits<{ remove: [id: number] }>()
emit('remove', 1)
```

**Vì sao:** TypeScript kiểm tra chặt tên sự kiện và kiểu payload dựa trên những gì bạn đã khai báo trong `defineEmits`.

### Lỗi 4. Dùng nhầm `import { defineProps }`

```ts
// ❌ Sai (không cần thiết và có thể gây cảnh báo): defineProps là compiler macro
import { defineProps } from 'vue'

// ✅ Đúng: dùng thẳng trong <script setup>
const props = defineProps<{ title: string }>()
```

**Vì sao:** `defineProps` và `defineEmits` được trình biên dịch Vue xử lý lúc build nên luôn có sẵn trong `<script setup>`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tách UI lớn thành các component nhỏ giúp code gọn, rõ trách nhiệm và tái sử dụng được.
- Giao tiếp Cha ↔ Con theo nguyên tắc **one-way data flow**: **Props đi xuống, Events đi lên**.
- Component Con dùng `defineProps<...>()` để nhận dữ liệu chỉ đọc từ Cha; luôn nhớ dùng `:` khi truyền số/boolean/object.
- Component Con dùng `defineEmits<...>()` để phát sự kiện kèm payload lên Cha; Cha lắng nghe bằng `@eventName`.
- `defineProps` và `defineEmits` là compiler macro trong `<script setup>`, không cần `import`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Components Basics](https://vuejs.org/guide/essentials/component-basics.html): đối chiếu khái niệm tách component, truyền props và lắng nghe event ở mục 2–3.
- [Vue.js: Props](https://vuejs.org/guide/components/props.html): đối chiếu `defineProps()`, truyền giá trị tĩnh vs động và quy tắc one-way data flow ở mục 3.1 và mục 4.
- [Vue.js: Component Events](https://vuejs.org/guide/components/events.html): đối chiếu `defineEmits()`, phát sự kiện kèm tham số và bắt sự kiện ở Cha ở mục 3.2.

Bài tiếp theo: **08. Slots (`<slot>`, Named Slots và Scoped Slots cơ bản)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/08-slots.md
````markdown
---
title: "Slots: Truyền giao diện từ Cha vào Con (<slot>, Named Slots)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 8
goals:
  - "Hiểu khi nào dùng <slot> thay cho props (truyền cấu trúc HTML/component thay vì chỉ chuỗi hay số)."
  - "Biết tạo default slot (kèm nội dung dự phòng fallback) và named slots bằng v-slot (#)."
  - "Biết dùng scoped slot ở mức cơ bản để component Cha nhận dữ liệu ngược từ Con khi tuỳ biến giao diện."
docs:
  - label: "Vue.js: Slots"
    url: "https://vuejs.org/guide/components/slots.html"
quiz:
  - question: "Khi nào bạn nên dùng <slot /> thay vì prop?"
    options: ["Khi cần truyền một số ID hoặc boolean", "Khi muốn Cha tự quyết định phần HTML/component hiển thị bên trong Con (ví dụ nội dung Card hoặc Modal)", "Khi muốn Con gửi sự kiện lên Cha", "Khi cần chia sẻ state toàn cục giữa các trang"]
    answer: 1
    explanation: "Props phù hợp cho dữ liệu (string, number, object), còn slot dùng để truyền cả khối template/HTML linh hoạt vào bên trong component Con."
  - question: "Trong component Cha, cú pháp viết tắt của v-slot:header là gì?"
    options: [":header", "@header", "#header", "$header"]
    answer: 2
    explanation: "Ký hiệu viết tắt của v-slot: là dấu #. Ví dụ <template #header>...</template>."
  - question: "Nếu component Con viết <slot>Submit</slot> và Cha không truyền nội dung gì vào giữa thẻ mở-đóng, màn hình sẽ hiện gì?"
    options: ["Không hiện gì cả", "Hiện chữ 'Submit' (fallback content)", "Báo lỗi thiếu slot", "Hiện chữ 'default'"]
    answer: 1
    explanation: "Nội dung đặt bên trong thẻ <slot>...</slot> ở component Con đóng vai trò fallback, tự hiển thị khi Cha không truyền gì."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của `<slot>` trong việc tạo các component khung linh hoạt như Card, Modal, Alert, Button.
- **Biết** khai báo và sử dụng default slot (kèm fallback content) và named slots (`#header`, `#footer`).
- **Biết** đọc dữ liệu từ Con qua *scoped slot* để Cha tự tuỳ biến cách hiển thị từng dòng dữ liệu.

## 2. Giải thích

### Slot là gì?

Ở bài 07, bạn đã dùng `defineProps` để truyền dữ liệu (`title`, `user`, `todo`) vào component Con. Nhưng hãy thử nghĩ bạn xây một component `AppCard.vue` (khung bo góc có tiêu đề và phần thân): có trang muốn nhét một đoạn văn vào thân Card, trang khác muốn nhét cả bảng danh sách User, trang khác lại muốn đặt thêm nút bấm. Nếu dùng prop kiểu `bodyText: string`, bạn không thể truyền thoải mái các thẻ HTML và component con khác vào được. **Slot** sinh ra để giải quyết đúng việc đó: chừa sẵn "ô trống chứa giao diện" bên trong component Con để Cha tự điền HTML vào.

Hãy tưởng tượng một **khung ảnh rỗng**. Nhà sản xuất tạo sẵn khung gỗ, lớp kính và viền trang trí (đó là `AppCard.vue`). Phần ở giữa chừa trống chính là **`<slot />`**: người mua (component Cha) thích đặt ảnh gia đình, tấm thiệp hay bức tranh vào đều được, không cần sửa lại xưởng làm khung. Nếu người mua chưa bỏ gì vào, khung ảnh có sẵn một tấm ảnh mẫu mặc định — đó gọi là **fallback content**.

### Vì sao cần Named Slots và Scoped Slots?

Một khung Modal hay Card thường không chỉ có một chỗ trống: nó có phần đầu (`header`), phần thân chính (`default`), và phần chân chứa nút (`footer`). **Named slots** giúp bạn đặt tên từng ô trống để Cha đưa đúng nội dung vào đúng vị trí. Còn **scoped slots** giải quyết tình huống ngược lại: Con đang giữ dữ liệu (ví dụ danh sách `users`), nhưng muốn để Cha quyết định giao diện mỗi dòng trông như thế nào.

### So sánh nhanh: Props vs Slots

| Tiêu chí | Props (`defineProps`) | Slots (`<slot>`) |
| --- | --- | --- |
| Thứ truyền từ Cha → Con | **Dữ liệu** (`string`, `number`, `User`, `boolean`) | **Giao diện / Template** (HTML, icon, component khác) |
| Độ linh hoạt UI | Cố định theo template của Con | Cha toàn quyền sắp xếp bố cục bên trong |
| Ví dụ điển hình | `:title`, `:disabled`, `:user` | Nội dung `Button`, thân `Modal`, `header`/`footer` của `Card` |

## 3. Cú pháp

### 3.1. Default Slot và Fallback Content

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con: <ChildName>.vue -->
<template>
  <div class="<wrapperClass>">
    <slot><fallbackText></slot>
  </div>
</template>

<!-- Component Cha -->
<template>
  <<ChildName>>
    <p><customHtmlContent></p>
  </<ChildName>>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<slot>` | Thẻ giữ chỗ trong Con, nơi nội dung của Cha sẽ được chèn vào | Có (trong Con) | thẻ đặc biệt của Vue |
| `<fallbackText>` | Nội dung mặc định hiện ra nếu Cha dùng thẻ tự đóng `<ChildName />` | Tuỳ chọn | văn bản hoặc HTML |
| `<customHtmlContent>` | Bất kỳ thẻ HTML, biểu thức `{{ }}` hay component nào từ Cha | Tuỳ chọn | template hợp lệ |

**Lớp 3a. Ví dụ tối thiểu** (nút bấm `AppButton.vue` có fallback)

```vue
<!-- src/components/AppButton.vue -->
<template>
  <button class="btn">
    <slot>Submit</slot>
  </button>
</template>
```

Khi gọi ở Cha: `<AppButton />` hiện chữ `Submit`; còn `<AppButton>Save User</AppButton>` hiện chữ `Save User`.

**Lớp 3b. Ví dụ thực tế** (component `AlertBox.vue` nhận icon + văn bản linh hoạt)

```vue
<!-- src/components/AlertBox.vue -->
<template>
  <div class="alert-box" role="alert">
    <slot>Something went wrong.</slot>
  </div>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <AlertBox>
    <strong>Error:</strong> Could not load <code>/users</code>.
  </AlertBox>
</template>
```

### 3.2. Named Slots (`name` và `#slotName`)

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con -->
<template>
  <section>
    <header><slot name="<slotName>" /></header>
    <main><slot /></main>
  </section>
</template>

<!-- Component Cha -->
<template>
  <<ChildName>>
    <template #<slotName>>...</template>
    <template #default>...</template>
  </<ChildName>>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `name="<slotName>"` | Đặt tên cho vị trí slot trong component Con (không đặt tên mặc định là `default`) | Có (với named slot) | chuỗi tên |
| `<template #<slotName>>` | Thẻ bọc ở Cha để chỉ định nội dung chèn vào slot tương ứng (`#` viết tắt `v-slot:`) | Có | directive `#slotName` |
| `#default` | Chỉ định tường minh phần thân mặc định (có thể bỏ `<template #default>` nếu viết trực tiếp) | Tuỳ chọn | directive |

**Đọc từ trái sang phải**

```
<template #header><h2>User Profile</h2></template>
│         ││       └─ nội dung HTML Cha muốn đưa vào vùng header của Con
│         │└─ tên slot khớp với <slot name="header" /> trong Con
│         └─ viết tắt của v-slot:
└─ thẻ bọc không sinh ra thẻ DOM thừa trên trình duyệt
```

**Lớp 3. Ví dụ cụ thể** (component `AppCard.vue` có header, thân và footer)

```vue
<!-- src/components/AppCard.vue -->
<template>
  <article class="card">
    <header v-if="$slots.header" class="card-header">
      <slot name="header" />
    </header>
    <div class="card-body"><slot /></div>
    <footer class="card-footer">
      <slot name="footer" />
    </footer>
  </article>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <AppCard>
    <template #header><h3>Leanne Graham</h3></template>
    <p>Email: leannegraham@example.com</p>
    <template #footer><button>Edit Profile</button></template>
  </AppCard>
</template>
```

### 3.3. Scoped Slots cơ bản (Con truyền dữ liệu ra cho Cha tuỳ biến)

Khi Con có sẵn dữ liệu (ví dụ `user`) nhưng muốn Cha tự quyết định cách hiển thị, Con truyền thuộc tính lên thẻ `<slot>` và Cha nhận lại qua `#default="{ ... }"`.

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con -->
<slot :<propName>="<childValue>" />

<!-- Component Cha -->
<<ChildName> v-slot="{ <propName> }">
  {{ <propName> }}
</<ChildName>>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:<propName>="<childValue>"` | Dữ liệu Con gửi ra ngoài slot (slot props) | Có | biến/biểu thức trong Con |
| `v-slot="{ <propName> }"` | Cha destructure dữ liệu nhận được từ slot (hoặc dùng `#default="{ ... }"`) | Có | object slot props |

**Lớp 3. Ví dụ cụ thể** (`UserList.vue` lặp danh sách nhưng để Cha tự trang trí từng `user`)

```vue
<!-- src/components/UserList.vue -->
<script setup lang="ts">
interface User { id: number; name: string }
defineProps<{ users: User[] }>()
</script>

<template>
  <ul>
    <li v-for="user in users" :key="user.id">
      <slot :user="user">{{ user.name }}</slot>
    </li>
  </ul>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <UserList :users="users" v-slot="{ user }">
    <strong>#{{ user.id }}</strong> — {{ user.name }}
  </UserList>
</template>
```

> Ghi chú: Với tên slot động `#[slotName]`, xem thêm trong tài liệu chính chủ `Slots`.

## 4. Lỗi thường gặp

### Lỗi 1. Đặt `#slotName` trực tiếp lên thẻ `<div>` thay vì `<template>`

```vue
<!-- ❌ Sai: v-slot (#) chỉ dùng được trên <template> hoặc chính thẻ component -->
<AppCard>
  <div #header>User Profile</div>
</AppCard>

<!-- ✅ Đúng: bọc bằng <template #header> -->
<AppCard>
  <template #header><div>User Profile</div></template>
</AppCard>
```

**Vì sao:** Vue yêu cầu `v-slot` / `#` gắn trên `<template>` (hoặc lên thẻ component khi chỉ dùng default slot).

### Lỗi 2. Nhầm phạm vi biến (scope) bên trong nội dung slot

```vue
<!-- ❌ Sai: childTitle nằm trong AppCard.vue, Cha không đọc trực tiếp được -->
<AppCard>
  <p>{{ childTitle }}</p>
</AppCard>

<!-- ✅ Đúng: nội dung viết ở Cha chỉ đọc được biến của Cha (hoặc slot props nếu Con truyền ra) -->
<AppCard>
  <p>{{ parentTitle }}</p>
</AppCard>
```

**Vì sao:** Quy tắc của Vue: *"Mọi thứ trong template Cha được biên dịch trong scope của Cha; mọi thứ trong template Con được biên dịch trong scope của Con."*

### Lỗi 3. Trộn `v-slot` trực tiếp trên thẻ component khi lại có thêm named slot

```vue
<!-- ❌ Sai: gắn v-slot="{ user }" thẳng lên thẻ component nhưng bên trong lại thêm #footer -->
<UserList :users="users" v-slot="{ user }">
  <span>{{ user.name }}</span>
  <template #footer>Total: {{ users.length }}</template>
</UserList>

<!-- ✅ Đúng: tách rõ <template #default="{ user }"> khi có nhiều slot -->
<UserList :users="users">
  <template #default="{ user }"><span>{{ user.name }}</span></template>
  <template #footer>Total: {{ users.length }}</template>
</UserList>
```

**Vì sao:** Cú pháp viết tắt `v-slot` trên thẻ component chỉ dành cho trường hợp chỉ có duy nhất default slot.

### Lỗi 4. Đặt ký hiệu `:` thay vì `#` cho named slot

```vue
<!-- ❌ Sai: `:header` là v-bind:header (truyền prop), KHÔNG phải slot -->
<AppCard>
  <template :header>Title</template>
</AppCard>

<!-- ✅ Đúng: dùng `#header` (viết tắt v-slot:header) -->
<AppCard>
  <template #header>Title</template>
</AppCard>
```

**Vì sao:** Dấu `:` là `v-bind`, dấu `@` là `v-on`, còn dấu `#` mới là `v-slot`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `<slot>` khi muốn component Cha truyền cấu trúc HTML/component linh hoạt vào Con (thay vì chỉ truyền dữ liệu qua props).
- Nội dung nằm giữa `<slot>...</slot>` ở Con là **fallback content**, hiển thị khi Cha không truyền gì.
- Dùng **named slots** (`<slot name="header" />` ở Con và `<template #header>` ở Cha) khi component có nhiều vùng nội dung.
- Dùng **scoped slots** (`<slot :user="user" />` và `#default="{ user }"`) khi Con giữ dữ liệu nhưng muốn Cha tuỳ biến giao diện.
- Luôn nhớ quy tắc scope: nội dung đặt ở Cha đọc biến của Cha; `#` viết tắt cho `v-slot:`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Slots](https://vuejs.org/guide/components/slots.html): đối chiếu `<slot>`, render scope, fallback content, named slots (`#`) và scoped slots ở mục 2–4.

Bài tiếp theo: **09. Vòng đời Component (`onMounted` / `onUnmounted`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/09-lifecycle.md
````markdown
---
title: "Vòng đời Component (Lifecycle Hooks: onMounted, onUnmounted)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 9
goals:
  - "Hiểu các giai đoạn chính trong vòng đời một component Vue (khởi tạo, mount lên DOM, cập nhật, gỡ bỏ)."
  - "Biết dùng onMounted() để gọi API ban đầu hoặc thao tác khi DOM thật đã sẵn sàng."
  - "Biết dùng onUnmounted() để dọn dẹp timer, event listener tránh rò rỉ bộ nhớ (memory leak)."
docs:
  - label: "Vue.js: Lifecycle Hooks"
    url: "https://vuejs.org/guide/essentials/lifecycle.html"
  - label: "Vue.js: Composition API Lifecycle Hooks"
    url: "https://vuejs.org/api/composition-api-lifecycle.html"
quiz:
  - question: "Khi nào callback bên trong onMounted() được chạy?"
    options: ["Trước khi component được tạo", "Ngay sau khi component đã render xong và gắn lên DOM thật", "Mỗi khi có một ref thay đổi giá trị", "Ngay trước khi component bị xoá khỏi màn hình"]
    answer: 1
    explanation: "onMounted() chạy sau khi Vue gắn xong các thẻ HTML của component vào DOM, nên lúc này bạn mới truy cập được DOM hoặc an toàn chạy các tác vụ sau render đầu."
  - question: "Việc nào sau đây BẮT BUỘC nên dọn dẹp trong onUnmounted()?"
    options: ["Đặt lại giá trị của ref cục bộ", "Xoá setInterval hoặc window.removeEventListener đã đăng ký lúc mount", "Gọi console.log", "Import lại component"]
    answer: 1
    explanation: "Timer (setInterval) hoặc listener gắn lên window/document vẫn tiếp tục chạy ngầm sau khi component biến mất nếu bạn không huỷ trong onUnmounted()."
  - question: "Điều gì xảy ra nếu bạn đăng ký onMounted() bên trong một hàm setTimeout(..., 100)?"
    options: ["Chạy bình thường sau 100ms", "Vue cảnh báo và hook không gắn được vào instance hiện tại vì phải gọi đồng bộ trong lúc setup", "Tự động chuyển thành onUpdated()", "Báo lỗi cú pháp TypeScript"]
    answer: 1
    explanation: "Lifecycle hook phải được gọi đồng bộ ở cấp cao nhất của <script setup> để Vue biết nó thuộc về component instance nào."
---

## 1. Mục tiêu bài học

- **Hiểu** 4 giai đoạn vòng đời của một component: khởi tạo (*setup*), gắn lên DOM (*mount*), cập nhật (*update*), gỡ bỏ (*unmount*).
- **Biết** dùng `onMounted()` để tải dữ liệu ban đầu hoặc làm việc với phần tử DOM đã có mặt.
- **Biết** dùng `onUnmounted()` để dọn dẹp timer và event listener, tránh rò rỉ bộ nhớ (*memory leak*).

## 2. Giải thích

### Vòng đời Component là gì?

Mỗi component trong Vue không tồn tại mãi mãi: nó được **tạo ra** khi màn hình cần hiển thị, **gắn lên DOM** để người dùng nhìn thấy, **cập nhật** mỗi khi state/props đổi, rồi **gỡ bỏ khỏi DOM** khi người dùng chuyển trang hoặc `v-if` đổi sang `false`. **Lifecycle hooks** là các hàm cho phép bạn "cắm" code của mình chạy đúng vào những thời điểm quan trọng đó.

Hãy tưởng tượng một **quán ăn mở cửa trong ngày**. Lúc nhân viên vừa tới dọn hàng trước khi mở cửa là giai đoạn **`setup`** (khai báo `ref`, `computed`). Khi mở cửa bật đèn và đón khách ngồi vào bàn là **`onMounted`** — lúc này bàn ghế (DOM) đã có đủ, bạn mới bắt đầu phục vụ hoặc gọi lấy danh sách đơn hàng. Trong ngày có khách thêm món là **`update`**. Cuối ngày đóng cửa, tắt bếp ga và khoá cửa là **`onUnmounted`** — nếu quên tắt bếp (quên xoá `setInterval` hay `window.addEventListener`), hôm sau vẫn tốn điện tốn ga và gây lỗi.

### Vì sao trong `<script setup>` chỉ hay dùng `onMounted` và `onUnmounted`?

Ở Vue 3 `<script setup>`, bản thân phần code chạy ở top-level đã tương đương giai đoạn khởi tạo trước đây (`created`), nên bạn không cần hook riêng để khai báo biến. Trong dự án hằng ngày, 90% trường hợp bạn chỉ cần **`onMounted`** (gọi API lúc mở màn hình, focus ô input, đo kích thước DOM) và **`onUnmounted`** (dọn timer, huỷ lắng nghe phím tắt `Ctrl+K` trên `window`).

### So sánh nhanh các giai đoạn chính

| Giai đoạn | Hook trong `<script setup>` | Khi nào chạy? | Việc hay làm |
| --- | --- | --- | --- |
| Khởi tạo | Viết thẳng trong `<script setup>` | Lúc component được tạo | Khai báo `ref`, `computed`, `watch` |
| Đã gắn DOM | `onMounted(() => ...)` | Sau khi DOM thật đã render lần đầu | Gọi API ban đầu, gắn `window` listener, focus input |
| Cập nhật | `onUpdated(() => ...)` | Sau mỗi lần DOM vẽ lại *(ít dùng)* | Tránh sửa state ở đây (dễ lặp vô tận) |
| Đã gỡ bỏ | `onUnmounted(() => ...)` | Sau khi component bị xoá khỏi DOM | `clearInterval`, `removeEventListener`, abort request |

> Ghi chú: Các hook ít dùng hơn như `onBeforeMount`, `onBeforeUpdate`, `onBeforeUnmount`, `onActivated`/`onDeactivated` (`<KeepAlive>`) có thể tra thêm ở tài liệu chính chủ khi cần.

## 3. Cú pháp

### 3.1. Chạy code sau khi DOM sẵn sàng với `onMounted()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { onMounted } from 'vue'

onMounted(() => {
  <afterMountCode>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onMounted` | Hàm đăng ký lifecycle hook từ `'vue'` | Có | hàm |
| `() => { ... }` | Callback chỉ chạy **1 lần** ngay sau khi component gắn vào DOM | Có | `() => void` (hoặc `async () => void`) |
| `<afterMountCode>` | Tác vụ gọi API ban đầu, focus input, khởi tạo thư viện DOM... | Có | khối lệnh |

**Đọc từ trái sang phải**

```
onMounted(async () => { await loadUsers() })
│         │             └─ gọi hàm tải danh sách User sau khi DOM đã sẵn sàng
│         └─ callback có thể dùng async/await để gọi API
└─ hook của Vue, phải gọi đồng bộ ở top-level <script setup>
```

**Lớp 3a. Ví dụ tối thiểu** (focus ô tìm kiếm ngay khi mở màn hình)

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const searchInput = ref<HTMLInputElement | null>(null)

onMounted(() => {
  searchInput.value?.focus()
})
</script>

<template>
  <input ref="searchInput" placeholder="Type to search..." />
</template>
```

> **Ký hiệu lạ lần đầu gặp:** `ref="searchInput"` trên thẻ `<input>` gọi là **template ref** — Vue tự gán phần tử DOM `<input>` thật vào biến `searchInput.value` sau khi mount.

**Lớp 3b. Ví dụ thực tế** (tải danh sách Post khi mở trang với đủ loading / error state)

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface Post { id: number; title: string }
const posts = ref<Post[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  isLoading.value = true
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    if (!res.ok) throw new Error('Failed to load posts')
    posts.value = (await res.json()) as Post[]
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Unknown error'
  } finally { isLoading.value = false }
})
</script>
<template>
  <p v-if="isLoading">Loading...</p>
  <p v-else-if="errorMessage">{{ errorMessage }}</p>
  <ul v-else><li v-for="p in posts" :key="p.id">{{ p.title }}</li></ul>
</template>
```

### 3.2. Dọn dẹp tài nguyên với `onUnmounted()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { onMounted, onUnmounted } from 'vue'

let <resourceHandle>: number | undefined

onMounted(() => {
  // Đăng ký timer hoặc event listener toàn cục
})

onUnmounted(() => {
  // Dọn dẹp đúng tài nguyên đã tạo ở trên
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onUnmounted` | Hàm đăng ký hook chạy khi component bị gỡ khỏi DOM | Có | hàm |
| `<resourceHandle>` | Biến giữ ID của `setInterval` hoặc tham chiếu hàm listener để huỷ | Có (khi cần huỷ) | `number \| undefined` |

**Lớp 3. Ví dụ cụ thể** (đếm giây và lắng nghe phím `Escape` đúng chuẩn không rò rỉ bộ nhớ)

```vue
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const seconds = ref(0)
let timerId: number | undefined

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') console.log('Pressed Escape')
}

onMounted(() => {
  timerId = window.setInterval(() => { seconds.value++ }, 1000)
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  if (timerId !== undefined) window.clearInterval(timerId)
  window.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <p>Elapsed: {{ seconds }}s</p>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `onMounted` không đồng bộ (bên trong `setTimeout` hoặc sau `await`)

```ts
// ❌ Sai: gọi onMounted sau await làm mất liên kết với component instance
onMounted(async () => {
  await fetch('https://jsonplaceholder.typicode.com/users')
})
// hoặc:
setTimeout(() => {
  onMounted(() => console.log('Too late')) // Cảnh báo từ Vue!
}, 100)

// ✅ Đúng: luôn đặt onMounted / onUnmounted đồng bộ ở cấp cao nhất của <script setup>
onMounted(() => console.log('Mounted cleanly'))
```

**Vì sao:** Vue xác định hook thuộc về component nào dựa vào ngữ cảnh đồng bộ lúc hàm `setup` đang chạy.

### Lỗi 2. Đăng ký `setInterval` hoặc `window.addEventListener` mà quên `onUnmounted`

```ts
// ❌ Sai: mỗi lần mở lại component là sinh thêm 1 timer chạy song song mãi mãi
onMounted(() => {
  window.setInterval(() => console.log('tick'), 1000)
})

// ✅ Đúng: lưu lại timerId và clearInterval trong onUnmounted
let timerId: number | undefined
onMounted(() => {
  timerId = window.setInterval(() => console.log('tick'), 1000)
})
onUnmounted(() => {
  if (timerId !== undefined) window.clearInterval(timerId)
})
```

**Vì sao:** `window` tồn tại suốt vòng đời tab trình duyệt, không tự biến mất theo component.

### Lỗi 3. Truyền hàm ẩn danh mới vào `removeEventListener`

```ts
// ❌ Sai: hai hàm () => ... là hai tham chiếu khác nhau nên removeEventListener KHÔNG có tác dụng
onMounted(() => window.addEventListener('resize', () => console.log('resized')))
onUnmounted(() => window.removeEventListener('resize', () => console.log('resized')))

// ✅ Đúng: tách thành một hàm có tên dùng chung cho cả add và remove
function onResize() { console.log('resized') }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))
```

**Vì sao:** `removeEventListener` chỉ gỡ được đúng listener nếu bạn truyền vào chính tham chiếu hàm đã dùng khi `addEventListener`.

### Lỗi 4. Truy cập template `ref` quá sớm ở ngoài `onMounted`

```ts
// ❌ Sai: lúc <script setup> mới chạy, thẻ <input> chưa được tạo nên inputRef.value là null
const inputRef = ref<HTMLInputElement | null>(null)
inputRef.value?.focus() // Không chạy!

// ✅ Đúng: đợi vào onMounted mới thao tác DOM
onMounted(() => {
  inputRef.value?.focus()
})
```

**Vì sao:** Code top-level trong `<script setup>` chạy **trước** khi Vue render `<template>` ra DOM thật.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Vòng đời component gồm 4 bước chính: `setup` → `mounted` → `updated` → `unmounted`.
- `onMounted()` chạy 1 lần ngay sau khi DOM của component đã render xong — dùng để gọi API ban đầu, focus input hoặc gắn listener.
- `onUnmounted()` chạy khi component bị gỡ khỏi DOM — luôn dùng để `clearInterval` và `removeEventListener` tránh memory leak.
- Mọi lifecycle hook (`onMounted`, `onUnmounted`...) phải được gọi **đồng bộ ở top-level** của `<script setup>`.
- Với `window.addEventListener`, luôn tách thành hàm có tên để `removeEventListener` gỡ được đúng hàm đó.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Lifecycle Hooks](https://vuejs.org/guide/essentials/lifecycle.html): đối chiếu sơ đồ vòng đời component, `onMounted` và nguyên tắc gọi hook đồng bộ ở mục 2–4.
- [Vue.js: Composition API Lifecycle Hooks](https://vuejs.org/api/composition-api-lifecycle.html): đối chiếu chữ ký TypeScript và mô tả chi tiết `onMounted`, `onUnmounted` ở mục 3.

Bài tiếp theo: **10. Composables: Tái sử dụng logic reactive (`use...`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/10-composables.md
````markdown
---
title: "Composables: Tái sử dụng logic có state (use...)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 10
goals:
  - "Hiểu Composable là gì và phân biệt được với hàm tiện ích (utility function) thuần tuý."
  - "Biết viết một composable chuẩn với tiền tố use..., trả về object chứa ref để destructure không mất reactivity."
  - "Biết cách dùng composable bên trong <script setup lang=\"ts\"> và nắm quy tắc gọi đồng bộ."
docs:
  - label: "Vue.js: Composables"
    url: "https://vuejs.org/guide/reusability/composables.html"
quiz:
  - question: "Vì sao một composable nên trả về một plain object chứa các ref (ví dụ return { data, isLoading }) thay vì bọc trong reactive()?"
    options: ["Để file nhẹ hơn khi build", "Để component gọi có thể viết const { data, isLoading } = useFetch(...) mà vẫn giữ nguyên reactivity", "Vì reactive() không trả về từ hàm được", "Để tự động lưu vào localStorage"]
    answer: 1
    explanation: "Destructuring từ một plain object chứa các ref sẽ giữ nguyên từng ref phản ứng, còn destructure từ reactive() sẽ làm mất reactivity."
  - question: "Quy ước đặt tên bắt buộc theo tài liệu chính chủ Vue cho mọi composable là gì?"
    options: ["Bắt đầu bằng chữ get (ví dụ getUsers)", "Bắt đầu bằng chữ use (ví dụ useUsers, useAsync)", "Kết thúc bằng chữ Service", "Viết hoa toàn bộ tên hàm"]
    answer: 1
    explanation: "Vue quy ước đặt tên composable bắt đầu bằng `use` theo dạng camelCase (useMouse, useFetch, useToggle) để phân biệt rõ hàm có sử dụng Composition API."
  - question: "Sự khác nhau giữa utility function (ví dụ formatDate) và composable (ví dụ useFetch) là gì?"
    options: ["Utility function chỉ dùng cho CSS", "Composable quản lý state phản ứng (ref/computed/onMounted) theo vòng đời component, còn utility chỉ tính toán không giữ state", "Utility function không viết được bằng TypeScript", "Không có sự khác biệt nào"]
    answer: 1
    explanation: "Hàm tiện ích thuần nhận đầu vào và trả kết quả ngay (stateless). Composable đóng gói cả state phản ứng và lifecycle hook để dùng lại giữa nhiều component."
---

## 1. Mục tiêu bài học

- **Hiểu** *composable* là gì và khi nào nên tách logic ra khỏi component thành composable.
- **Biết** viết một composable đặt tên `use...` trả về object chứa các `ref` (kèm generic TypeScript `<T>`).
- **Biết** dùng composable trong `<script setup>` mà không làm mất reactivity hoặc vi phạm quy tắc lifecycle.

## 2. Giải thích

### Composable là gì?

Khi xây dựng ứng dụng thật, bạn sẽ thấy nhiều component lặp đi lặp lại cùng một đoạn logic có state: component `UserList` cần `data`, `isLoading`, `errorMessage` và gọi API trong `onMounted`; component `PostList` cũng cần y hệt 3 biến đó và cách xử lý lỗi đó; nhiều modal lại cùng có state `isOpen` kèm hàm `open` / `close` / `toggle`. **Composable** là một hàm bình thường (tên bắt đầu bằng `use...`) dùng Composition API (`ref`, `computed`, `watch`, `onMounted`, `onUnmounted`) để đóng gói đoạn logic đó cho nhiều component dùng lại.

Hãy tưởng tượng một **ổ cắm điện đa năng tháo lắp được**. Hàm tiện ích thuần (*utility function* như `formatCurrency`) giống như chiếc kéo: cắt xong là hết việc, không giữ trạng thái gì. **Composable** giống như **cụm ổ cắm có công tắc và cầu chì riêng**: mỗi phòng (mỗi component) cắm vào sẽ có một cụm công tắc độc lập, tự bật tắt đèn (`isLoading`), tự ngắt cầu chì khi dọn phòng (`onUnmounted`) mà các phòng không đụng nhau.

### Vì sao không dùng Mixins hay copy-paste?

Ở Vue 2 trước đây người ta hay dùng *Mixins*, nhưng mixins dễ gây trùng tên biến và khó lần xem biến đó từ đâu tới. Trong Vue 3, khi bạn viết `const { users, isLoading } = useUsers()`, bạn thấy rõ ngay mọi biến đến từ hàm nào, TypeScript tự gợi ý kiểu chính xác và mỗi component gọi `useUsers()` đều có bản sao state độc lập.

### So sánh nhanh: Utility Function vs Composable

| Tiêu chí | Utility Function (`formatDate`) | Composable (`useToggle`, `useFetch`) |
| --- | --- | --- |
| Có giữ state (`ref`/`computed`)? | Không (*stateless*) | **Có** (*stateful*) |
| Có dùng `onMounted` / `onUnmounted`? | Không | **Có** |
| Quy ước đặt tên | Tên động từ (`format...`, `parse...`) | Bắt đầu bằng **`use`** (`use...`) |
| Gọi ở đâu? | Bất kỳ file JS/TS nào | Ở cấp cao nhất của `<script setup>` (hoặc trong composable khác) |

## 3. Cú pháp

### 3.1. Tạo Composable trả về plain object chứa `ref`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/composables/use<FeatureName>.ts
import { ref } from 'vue'

export function use<FeatureName>(<initialParam>: <ParamType>) {
  const <stateVar> = ref<<StateType>>(<initialParam>)

  function <actionName>() {
    // cập nhật <stateVar>.value
  }

  return { <stateVar>, <actionName> }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `use<FeatureName>` | Tên hàm bắt buộc bắt đầu bằng `use` theo quy ước Vue | Có | hàm |
| `<stateVar>` | State phản ứng nội bộ của composable (`ref`, `computed`) | Có | `Ref<T>` |
| `<actionName>` | Các hàm thao tác lên state để component bên ngoài gọi | Tuỳ chọn | hàm |
| `return { <stateVar>, ... }` | Trả về **plain object** chứa các `ref` để destructure không mất reactivity | Có | object thường |

**Đọc từ trái sang phải**

```
const { data: users, isLoading, error } = useFetch<User[]>('/users')
│       │            │          │         │        │       └─ đường dẫn API truyền vào composable
│       │            │          │         │        └─ generic báo kiểu dữ liệu cho data
│       │            │          │         └─ hàm composable (trả về object chứa các ref)
│       │            │          └─ ref chứa thông báo lỗi
│       │            └─ ref boolean trạng thái đang tải
│       └─ đổi tên biến `data` thành `users` (vẫn là Ref<User[] | null>)
└─ destructure trực tiếp ở <script setup>
```

**Lớp 3a. Ví dụ tối thiểu** (`useToggle.ts` dùng lại cho Modal, Drawer, Dropdown)

```ts
// src/composables/useToggle.ts
import { ref } from 'vue'

export function useToggle(initialValue = false) {
  const isOpen = ref(initialValue)
  const toggle = () => { isOpen.value = !isOpen.value }
  const open = () => { isOpen.value = true }
  const close = () => { isOpen.value = false }
  return { isOpen, toggle, open, close }
}
```

**Lớp 3b. Ví dụ thực tế** (`useFetch.ts` hỗ trợ generic `<T>`, quản lý loading/error/data)

```ts
// src/composables/useFetch.ts
import { onMounted, ref } from 'vue'

export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const errorMessage = ref('')

  async function execute() {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      data.value = (await res.json()) as T
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Request failed'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(execute)
  return { data, isLoading, errorMessage, refetch: execute }
}
```

### 3.2. Sử dụng Composable trong Component

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
import { use<FeatureName> } from '@/composables/use<FeatureName>'

const { <stateVar>, <actionName> } = use<FeatureName>(<arg>)
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `import { use... }` | Nạp composable từ thư mục `src/composables/` | Có | ES import |
| `const { ... } = use...()` | Gọi **đồng bộ ở top-level** `<script setup>` và destructure kết quả | Có | plain object |

**Lớp 3. Ví dụ cụ thể** (dùng `useFetch<User[]>` trong `UsersView.vue`)

```vue
<script setup lang="ts">
import { useFetch } from '@/composables/useFetch'

interface User { id: number; name: string }

const { data: users, isLoading, errorMessage, refetch } = useFetch<User[]>(
  'https://jsonplaceholder.typicode.com/users',
)
</script>

<template>
  <button @click="refetch">Reload</button>
  <p v-if="isLoading">Loading users...</p>
  <p v-else-if="errorMessage">{{ errorMessage }}</p>
  <ul v-else-if="users">
    <li v-for="user in users" :key="user.id">{{ user.name }}</li>
  </ul>
</template>
```

> Ghi chú: Khi muốn truyền một `ref` hoặc getter thay đổi theo thời gian vào composable (ví dụ URL thay đổi theo `userId`), tài liệu Vue cung cấp `toValue()` và `watchEffect` — xem thêm ở mục Reactive Arguments trong tài liệu chính chủ `Composables`.

## 4. Lỗi thường gặp

### Lỗi 1. Bọc giá trị trả về của composable bằng `reactive()`

```ts
// ❌ Sai: component gọi `const { count } = useCounter()` sẽ mất reactivity
export function useCounter() {
  const state = reactive({ count: 0 })
  return state
}

// ✅ Đúng: trả về plain object chứa ref
export function useCounter() {
  const count = ref(0)
  return { count }
}
```

**Vì sao:** Destructuring các thuộc tính nguyên thuỷ từ `reactive()` làm đứt liên kết theo dõi thay đổi của Vue, còn plain object chứa `ref` thì giữ nguyên.

### Lỗi 2. Đặt composable ở cấp module ngoài hàm dẫn tới dùng chung state

```ts
// ❌ Sai: khai báo ref NGOÀI hàm → mọi component dùng chung 1 biến, dễ rò dữ liệu giữa các màn hình
const isOpen = ref(false)
export function useModal() {
  return { isOpen }
}

// ✅ Đúng: tạo ref BÊN TRONG hàm để mỗi component có state riêng
export function useModal() {
  const isOpen = ref(false)
  return { isOpen }
}
```

**Vì sao:** Code bên ngoài hàm chỉ chạy 1 lần khi import file; đặt `ref()` bên trong hàm đảm bảo mỗi lần gọi tạo một bản sao sạch.

### Lỗi 3. Gọi composable có lifecycle hook bên trong `if` hoặc sau `await`

```ts
// ❌ Sai: onMounted bên trong useFetch sẽ không gắn được vào component nếu gọi sau await
async function load() {
  await someAsyncTask()
  const { data } = useFetch('/users') // Sai ngữ cảnh!
}

// ✅ Đúng: luôn gọi composable đồng bộ ở top-level của <script setup>
const { data } = useFetch('/users')
```

**Vì sao:** Composable có dùng `onMounted` / `onUnmounted` phải chạy đồng bộ lúc `<script setup>` khởi tạo giống như gọi trực tiếp các hook đó.

### Lỗi 4. Đặt tên hàm không theo quy ước `use...`

```ts
// ❌ Khó nhận biết: không biết hàm này có dùng ref/onMounted bên trong hay không
export function fetchUsersLogic() { /* ... */ }

// ✅ Chuẩn Vue: luôn bắt đầu bằng `use`
export function useUsers() { /* ... */ }
```

**Vì sao:** Tiền tố `use` là tín hiệu rõ ràng cho cả đồng đội lẫn công cụ kiểm tra biết hàm này tuân theo quy tắc của Composition API.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Composable** là hàm đặt tên `use...` đóng gói stateful logic (`ref`, `computed`, `watch`, `onMounted`, `onUnmounted`) để tái sử dụng giữa các component.
- Khác với utility function thuần, composable giữ state phản ứng và gắn vào vòng đời component.
- Luôn tạo `ref` **bên trong** hàm composable và trả về **plain object** chứa các `ref` để component destructure an toàn.
- Luôn gọi composable **đồng bộ ở top-level** của `<script setup>`.
- Dùng generic `<T>` khi viết composable dùng lại cho nhiều kiểu dữ liệu API (`useFetch<User[]>`, `useFetch<Todo[]>`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Composables](https://vuejs.org/guide/reusability/composables.html): đối chiếu định nghĩa composable, quy ước đặt tên `use...`, ví dụ `useFetch`, quy ước trả về object chứa `ref` và nguyên tắc gọi đồng bộ ở mục 2–4.

Bài tiếp theo: **11. Provide / Inject: Truyền dữ liệu xuyên nhiều cấp component**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/11-provide-inject.md
````markdown
---
title: "Provide / Inject: Truyền dữ liệu xuyên nhiều cấp component"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 11
goals:
  - "Hiểu vấn đề prop drilling và khi nào nên dùng provide / inject thay cho props."
  - "Biết cung cấp dữ liệu bằng provide() ở component tổ tiên và nhận bằng inject() ở component con cháu."
  - "Biết dùng InjectionKey<T> (Symbol) để giữ an toàn kiểu TypeScript và tránh trùng tên key."
docs:
  - label: "Vue.js: Provide / Inject"
    url: "https://vuejs.org/guide/components/provide-inject.html"
  - label: "Vue.js: TypeScript with Composition API"
    url: "https://vuejs.org/guide/typescript/composition-api.html"
quiz:
  - question: "Provide / Inject sinh ra để giải quyết vấn đề nào?"
    options: ["Gọi API nhanh hơn Axios", "Tránh phải truyền props vòng vo qua nhiều component trung gian không dùng tới dữ liệu đó (prop drilling)", "Thay thế hoàn toàn v-model trong form", "Thay thế thẻ <slot> trong Card"]
    answer: 1
    explanation: "Khi dữ liệu nằm ở Cha rất cao nhưng chỉ Cháu sâu bên dưới mới cần, truyền props qua từng tầng trung gian rất rối. Provide / Inject truyền thẳng từ tổ tiên xuống hậu duệ."
  - question: "Vì sao tài liệu Vue khuyến nghị dùng Symbol (hoặc InjectionKey<T>) làm key thay vì chuỗi thường trong dự án lớn?"
    options: ["Chuỗi thường không truyền được ref()", "Symbol giúp đảm bảo duy nhất (không đụng tên key) và InjectionKey<T> giúp TypeScript tự suy luận kiểu khi inject", "Symbol tự lưu dữ liệu vào localStorage", "inject() chỉ nhận Symbol ở Vue 3"]
    answer: 1
    explanation: "Symbol là định danh duy nhất nên không bao giờ bị ghi đè nhầm khi nhiều thư viện/module dùng chung tên key."
  - question: "Chuyện gì xảy ra nếu component Con gọi inject('theme') nhưng không có component tổ tiên nào gọi provide('theme', ...)?"
    options: ["Ứng dụng dừng ngay lập tức", "Trả về undefined (hoặc giá trị mặc định nếu bạn truyền tham số thứ 2 vào inject)", "Vue tự tìm trong Pinia", "Báo lỗi biên dịch Vite"]
    answer: 1
    explanation: "Nếu không tìm thấy provider tương ứng ở cây component phía trên, inject() trả về undefined (kèm cảnh báo dev) trừ khi bạn cung cấp default value."
---

## 1. Mục tiêu bài học

- **Hiểu** vấn đề *prop drilling* và nhận diện được tình huống nên dùng `provide` / `inject`.
- **Biết** cung cấp dữ liệu (tĩnh hoặc `ref`) bằng `provide()` và nhận lại ở component cháu bằng `inject()`.
- **Biết** dùng `Symbol` kèm `InjectionKey<T>` để đảm bảo an toàn kiểu TypeScript và tránh xung đột tên.

## 2. Giải thích

### Provide / Inject là gì?

Ở bài 07, bạn đã dùng `props` để truyền dữ liệu từ Cha xuống Con trực tiếp. Nhưng trong ứng dụng thực tế, cây component thường lồng 4–5 tầng: `App` → `DashboardLayout` → `Sidebar` → `UserMenu` → `ThemeButton`. Nếu `App` giữ biến `currentUser` hoặc `theme` và chỉ `ThemeButton` cần dùng, việc truyền prop qua `DashboardLayout`, `Sidebar`, `UserMenu` chỉ để "chuyển hộ" rất rối và khó bảo trì — hiện tượng này gọi là **prop drilling**.

Hãy tưởng tượng một **đài phát sóng nội bộ trong toà nhà**. Truyền `props` giống như **chuyền tay tờ giấy từ tầng 5 xuống tầng 4, tầng 3, tầng 2 rồi mới tới tầng 1** — người ở tầng giữa chẳng đọc nhưng vẫn phải cầm đưa tiếp. **`provide()`** giống như người quản lý ở tầng 5 phát thông tin lên một tần số riêng (`key`), còn **`inject()`** giống như bất kỳ phòng nào ở tầng dưới muốn nghe thì bật đúng tần số đó để nhận thẳng, không làm phiền các tầng trung gian.

### Vì sao không dùng Provide / Inject cho mọi thứ?

Dù rất tiện, bạn **không** nên thay toàn bộ `props` bằng `provide/inject`. Với quan hệ Cha–Con trực tiếp (chỉ cách 1 tầng), `props` vẫn rõ ràng hơn nhiều vì bạn nhìn ngay trên thẻ `<UserCard :user="user" />` là biết component nhận gì. Hãy dành `provide/inject` cho dữ liệu ngữ cảnh dùng chung theo nhánh cây (theme, ngôn ngữ hiện tại, thông tin user đang đăng nhập, nhóm component `Tabs` / `TabPanel`).

### So sánh nhanh: Props vs Provide / Inject

| Tiêu chí | Props (`defineProps`) | `provide()` / `inject()` |
| --- | --- | --- |
| Khoảng cách truyền | **Cha → Con trực tiếp** (1 cấp) | **Tổ tiên → Hậu duệ** (bất kỳ độ sâu nào) |
| Component trung gian | Phải nhận và chuyển tiếp hộ | **Không cần biết** tới dữ liệu đó |
| Độ rõ ràng khi đọc code | Rất cao (thấy ngay ở template) | Kém rõ hơn (phải tìm nơi `provide`) |
| Nên dùng khi | Truyền dữ liệu bình thường | Bị *prop drilling* qua ≥ 3 cấp hoặc component lồng nhau |

> Ghi chú: Với state toàn cục phức tạp cần chia sẻ giữa nhiều trang độc lập, bạn sẽ dùng **Pinia** (học ở Part C).

## 3. Cú pháp

### 3.1. Cung cấp dữ liệu bằng `provide()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { provide } from 'vue'

provide(<injectionKey>, <valueOrRef>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `provide` | Hàm đăng ký cung cấp dữ liệu cho mọi component con cháu | Có | hàm |
| `<injectionKey>` | Tên định danh duy nhất (nên dùng `Symbol` / `InjectionKey<T>`) | Có | `string \| InjectionKey<T>` |
| `<valueOrRef>` | Giá trị tĩnh hoặc `ref` phản ứng (hoặc object chứa ref + hàm cập nhật) | Có | `T` |

**Lớp 3a. Ví dụ tối thiểu** (truyền chuỗi đơn giản)

```ts
// Trong component Cha / Tổ tiên (ví dụ App.vue)
import { provide, ref } from 'vue'

const theme = ref<'light' | 'dark'>('light')
provide('theme', theme)
```

**Lớp 3b. Ví dụ thực tế** (dùng `InjectionKey<T>` để an toàn tuyệt đối với TypeScript)

```ts
// src/keys/userContext.ts — đặt key ở file riêng để Cha và Con dùng chung
import type { InjectionKey, Ref } from 'vue'

export interface User {
  id: number
  name: string
}

export const currentUserKey: InjectionKey<Ref<User | null>> = Symbol('currentUser')
```

```vue
<!-- src/App.vue (Provider) -->
<script setup lang="ts">
import { provide, ref } from 'vue'
import { currentUserKey, type User } from '@/keys/userContext'

const currentUser = ref<User | null>({ id: 1, name: 'Leanne Graham' })
provide(currentUserKey, currentUser)
</script>
```

> **Ký hiệu lạ lần đầu gặp:** `InjectionKey<T>` là một kiểu TypeScript có sẵn của Vue (mở rộng từ `Symbol`). Khi bạn gắn kiểu đó cho `Symbol('currentUser')`, cả `provide` lẫn `inject` sẽ tự biết chính xác kiểu dữ liệu mà không cần ép kiểu tay.

### 3.2. Nhận dữ liệu ở component hậu duệ bằng `inject()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { inject } from 'vue'

const <injectedVar> = inject(<injectionKey>, <defaultValue>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `inject` | Hàm tìm dữ liệu từ tổ tiên gần nhất đã `provide` cùng key | Có | hàm |
| `<injectionKey>` | Đúng `string` hoặc `InjectionKey<T>` mà tổ tiên đã dùng | Có | `string \| InjectionKey<T>` |
| `<defaultValue>` | Giá trị dự phòng nếu không có tổ tiên nào `provide` | Tuỳ chọn | `T` (hoặc `undefined` nếu bỏ qua) |

**Đọc từ trái sang phải**

```
const currentUser = inject(currentUserKey, ref(null))
│     │             │      │               └─ giá trị mặc định nếu không tìm thấy provider
│     │             │      └─ Symbol key có kiểu InjectionKey<Ref<User | null>>
│     │             └─ hàm lấy dữ liệu từ component tổ tiên
│     └─ TS tự suy luận đúng kiểu Ref<User | null>
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (nhận `theme` bằng key chuỗi có default)

```vue
<script setup lang="ts">
import { inject } from 'vue'

const theme = inject<string>('theme', 'light')
</script>

<template>
  <p>Current theme: {{ theme }}</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (nhận `currentUser` từ `InjectionKey` ở component cháu sâu)

```vue
<!-- src/components/UserGreeting.vue -->
<script setup lang="ts">
import { inject, ref } from 'vue'
import { currentUserKey } from '@/keys/userContext'

// Không cần prop drilling qua Layout hay Sidebar
const currentUser = inject(currentUserKey, ref(null))
</script>

<template>
  <p v-if="currentUser">Signed in as {{ currentUser.name }}</p>
  <p v-else>Guest user</p>
</template>
```

> Ghi chú: Theo tài liệu chính chủ Vue, khi cần cho phép component con cháu thay đổi dữ liệu đã `provide`, cách sạch nhất là đặt hàm cập nhật ngay cạnh state ở component Provider rồi truyền cả hai xuống (tránh để nhiều component con tự ý sửa chung một `ref`).

**Lớp 3c. Pattern thực tế (cung cấp kèm hàm cập nhật để dễ kiểm soát)**

```vue
<!-- Trong component Provider -->
<script setup lang="ts">
import { provide, readonly, ref } from 'vue'

const theme = ref<'light' | 'dark'>('light')

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// Bọc readonly để Con chỉ đọc `theme`, muốn đổi thì gọi `toggleTheme`
provide('themeContext', { theme: readonly(theme), toggleTheme })
</script>
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `provide()` hoặc `inject()` bất đồng bộ (sau `await` hoặc trong hàm click)

```ts
// ❌ Sai: inject() bên trong event handler sẽ không gắn được vào instance hiện tại
function handleClick() {
  const theme = inject('theme') // Cảnh báo từ Vue & trả về undefined
  console.log(theme)
}

// ✅ Đúng: gọi đồng bộ ở top-level của <script setup>
const theme = inject('theme', 'light')
function handleClick() {
  console.log(theme)
}
```

**Vì sao:** Giống lifecycle hook, `provide()` và `inject()` phải chạy đồng bộ trong lúc `setup` để Vue xác định đúng vị trí trong cây component.

### Lỗi 2. Dùng `inject()` để nhận dữ liệu từ component Con hoặc anh em

```ts
// ❌ Sai hiểu lầm: provide ở component Con, rồi cố inject ở Cha hoặc component kế bên
// Cây chỉ truyền MỘT CHIỀU từ trên (tổ tiên) xuống dưới (hậu duệ)

// ✅ Đúng: đưa provide() lên component tổ tiên chung gần nhất của cả hai
```

**Vì sao:** `inject()` chỉ đi ngược lên phía trên cây component để tìm `provide()`, không bao giờ tìm xuống Con hay sang ngang.

### Lỗi 3. Dùng sai tên chuỗi key (gõ nhầm 1 ký tự)

```ts
// ❌ Sai: provider viết 'currentUser', consumer viết 'curentUser' (mất 1 chữ r)
provide('currentUser', user)
const injected = inject('curentUser') // Trả về undefined, TS không báo lỗi!

// ✅ Đúng: dùng hằng InjectionKey / Symbol export từ một file chung
provide(currentUserKey, user)
const injected = inject(currentUserKey)
```

**Vì sao:** Chuỗi thuần rất dễ sai chính tả âm thầm; `InjectionKey<T>` được TypeScript kiểm tra ngay khi gõ code.

### Lỗi 4. Truyền giá trị thô thay vì `ref` khi cần dữ liệu phản ứng

```ts
// ❌ Sai: chỉ truyền chuỗi tĩnh 'light' tại lúc khởi tạo — sau đó đổi theme.value thì Con không biết
const theme = ref('light')
provide('theme', theme.value)

// ✅ Đúng: truyền chính biến ref `theme`
provide('theme', theme)
```

**Vì sao:** Giống `watch()`, `.value` cắt rời liên kết reactivity; truyền cả `ref` giúp mọi component `inject` tự cập nhật khi đổi.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `provide()` và `inject()` giúp truyền dữ liệu thẳng từ component tổ tiên xuống con cháu sâu, tránh **prop drilling**.
- Chỉ dùng khi dữ liệu đi qua nhiều cấp trung gian; với Cha–Con trực tiếp vẫn ưu tiên `props`.
- Luôn ưu tiên dùng **`InjectionKey<T>`** (`Symbol`) đặt ở file riêng để tránh đụng tên key và có kiểm tra kiểu TypeScript đầy đủ.
- Truyền chính **`ref`** vào `provide()` nếu muốn các component con cháu tự cập nhật khi dữ liệu thay đổi.
- Cả `provide()` và `inject()` phải gọi **đồng bộ ở top-level** của `<script setup>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Provide / Inject](https://vuejs.org/guide/components/provide-inject.html): đối chiếu khái niệm prop drilling, `provide()`, `inject()`, default value, dùng `Symbol` và lưu ý đồng bộ ở mục 2–4.
- [Vue.js: TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html): đối chiếu mục typing `provide`/`inject` bằng `InjectionKey<T>` ở mục 3.

Bài tiếp theo: **12. Typing Vue 3 với TypeScript (`defineProps`, `defineEmits`, `ref` nâng cao)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/12-typing-vue-ts.md
````markdown
---
title: "Typing Vue 3 với TypeScript (defineProps, defineEmits, withDefaults)"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 12
goals:
  - "Hiểu vì sao dùng type-based declaration (generic TS) cho defineProps và defineEmits thay vì runtime array/object."
  - "Biết khai báo props có kiểu rõ ràng bằng interface và đặt giá trị mặc định bằng withDefaults()."
  - "Biết khai báo emits chặt chẽ bằng tuple type và typing đúng cho ref / DOM template ref."
docs:
  - label: "Vue.js: TypeScript with Composition API"
    url: "https://vuejs.org/guide/typescript/composition-api.html"
  - label: "Vue.js: <script setup> TypeScript Features"
    url: "https://vuejs.org/api/sfc-script-setup.html"
quiz:
  - question: "Khi dùng type-based defineProps<Props>() có thuộc tính tuỳ chọn (ví dụ compact?: boolean), làm sao đặt giá trị mặc định chuẩn?"
    options: ["Gán thẳng trong interface: compact?: boolean = false", "Dùng withDefaults(defineProps<Props>(), { compact: false })", "Dùng defaultProps() từ vue-router", "Không thể đặt giá trị mặc định với TypeScript"]
    answer: 1
    explanation: "Interface của TypeScript chỉ mô tả kiểu và biến mất khi chạy. withDefaults() giúp gán giá trị mặc định runtime cho props tuỳ chọn."
  - question: "Trong Vue 3.3+, cú pháp ngắn gọn nào đúng để khai báo sự kiện 'update' gửi kèm id (number) và title (string)?"
    options: ["defineEmits<{ update: [id: number, title: string] }>()", "defineEmits(['update: number, string'])", "defineEmits<{ update: string }>()", "defineEmits<number>()"]
    answer: 0
    explanation: "Cú pháp named tuple [id: number, title: string] vừa ngắn gọn vừa giữ nguyên tên tham số để IDE gợi ý rõ ràng."
  - question: "Vì sao template ref trỏ tới thẻ <input> thường được khai báo là ref<HTMLInputElement | null>(null)?"
    options: ["Để tăng tốc độ gõ phím", "Vì trước khi component mount, phần tử DOM chưa tồn tại nên giá trị ban đầu là null", "Vì HTMLInputElement không hỗ trợ trong TypeScript", "Để tránh dùng onMounted"]
    answer: 1
    explanation: "Lúc <script setup> mới chạy, DOM chưa được render nên ref có giá trị null; sau khi mount nó mới giữ phần tử HTMLInputElement."
---

## 1. Mục tiêu bài học

- **Hiểu** lợi ích của *type-based declaration* (`defineProps<T>()`, `defineEmits<T>()`) trong dự án TypeScript strict.
- **Biết** kết hợp `interface`, `defineProps<Props>()` và `withDefaults()` để đặt giá trị mặc định an toàn.
- **Biết** khai báo `defineEmits` theo dạng tuple và gõ đúng kiểu cho `ref<T | null>(null)` cũng như template ref.

## 2. Giải thích

### Vì sao cần Typing chặt cho Component Vue?

Ở bài 07, bạn đã làm quen cơ bản với `defineProps` và `defineEmits`. Khi dự án lớn dần lên vài chục component, rất dễ xảy ra những lỗi nhỏ nhưng khó chịu: truyền nhầm `user.id` (number) vào prop chờ `string`, quên truyền prop bắt buộc `title`, hoặc gõ sai tên sự kiện `@remov` thay vì `@remove`. Khi kết hợp `<script setup lang="ts">` với **type-based declaration**, trình soạn thảo (VS Code) sẽ báo đỏ ngay lúc bạn đang gõ code, trước cả khi bạn mở trình duyệt.

Hãy tưởng tượng một **đầu cắm sạc có khắc rõ thông số và hình dạng chân cắm**. Không có TypeScript giống như dùng một **ổ cắm không có nhãn**: cắm nhầm dây vẫn chui vào được nhưng thiết bị chỉ hỏng lúc bật nguồn (runtime). Khai báo `defineProps<Props>()` và `defineEmits<Emits>()` giống như **thiết kế đầu cắm chuẩn**: cắm sai loại hoặc thiếu chân cắm là bị chặn ngay lập tức.

### So sánh nhanh: Runtime vs Type-based Declaration

| Tiêu chí | Runtime (`defineProps({ ... })`) | Type-based (`defineProps<Props>()`) |
| --- | --- | --- |
| Độ gọn nhẹ | Dài dòng khi nhiều kiểu object/union | Rất gọn, dùng thẳng `interface` TS |
| Kiểm tra kiểu lúc viết code | Hạn chế với object lồng nhau | **Kiểm tra strict đầy đủ** |
| Dùng lại kiểu giữa API và UI | Phải viết lại hai nơi | Import thẳng `interface User` dùng chung |
| Khuyến nghị cho dự án TS | Chỉ dùng khi cần runtime validation | **Lựa chọn mặc định** |

> Ghi chú: Trong Vue 3.5+, bạn cũng có thể dùng *Reactive Props Destructure* (`const { compact = false } = defineProps<Props>()`) để đặt mặc định trực tiếp. Tuy nhiên `withDefaults()` vẫn chạy tốt trên mọi bản Vue 3.x và được dùng rất phổ biến trong các dự án hiện có.

## 3. Cú pháp

### 3.1. Khai báo Props và giá trị mặc định bằng `withDefaults()`

**Lớp 1. Cú pháp tổng quát**

```ts
interface <PropsInterface> {
  <requiredProp>: <PropType>
  <optionalProp>?: <OptionalType>
}

const <propsVar> = withDefaults(defineProps<<PropsInterface>>(), {
  <optionalProp>: <defaultValue>,
})
```

> `<PropsInterface>` là chỗ trống, thay bằng tên interface thật của component (ví dụ `UserCardProps`). Với giá trị mặc định là object hoặc array, phải truyền bằng **arrow function** `() => ({ ... })` hoặc `() => []`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `interface <PropsInterface>` | Định nghĩa hợp đồng dữ liệu Cha phải truyền xuống | Có | interface TS |
| `defineProps<...>()` | Macro khai báo kiểu cho props | Có | compiler macro |
| `withDefaults(..., { ... })` | Macro gán giá trị mặc định runtime cho prop có dấu `?` | Tuỳ chọn | compiler macro |
| `<defaultValue>` | Giá trị dùng khi Cha không truyền prop (hoặc truyền `undefined`) | Có (trong `withDefaults`) | khớp `<OptionalType>` |

**Đọc từ trái sang phải**

```
const props = withDefaults(defineProps<UserCardProps>(), { compact: false })
│     │       │            │           │                   └─ giá trị mặc định nếu Cha bỏ qua compact
│     │       │            │           └─ interface mô tả các props được phép nhận
│     │       │            └─ macro khai báo props theo kiểu TypeScript
│     │       └─ macro bọc ngoài để gán mặc định runtime
│     └─ biến giữ props chỉ đọc trong <script setup>
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (`AppButton.vue`)

```vue
<!-- src/components/AppButton.vue -->
<script setup lang="ts">
interface AppButtonProps {
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

const props = withDefaults(defineProps<AppButtonProps>(), {
  variant: 'primary',
  disabled: false,
})
</script>

<template>
  <button :class="`btn-${props.variant}`" :disabled="props.disabled">
    <slot />
  </button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (import chung `interface User` và đặt mặc định cho mảng `tags`)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User { id: number; name: string; email: string }

interface UserCardProps {
  user: User
  showEmail?: boolean
  tags?: string[]
}

const props = withDefaults(defineProps<UserCardProps>(), {
  showEmail: true,
  tags: () => [], // Mảng/object mặc định BẮT BUỘC bọc trong hàm
})
</script>

<template>
  <article>
    <h3>{{ props.user.name }}</h3>
    <p v-if="props.showEmail">{{ props.user.email }}</p>
  </article>
</template>
```

### 3.2. Typing `defineEmits` và Template Ref

**Lớp 1. Cú pháp tổng quát**

```ts
// 1) Emits dạng named tuple (Vue 3.3+)
const emit = defineEmits<{
  <eventName>: [<paramName>: <ParamType>]
}>()

// 2) Template ref trỏ tới phần tử DOM
const <elRefName> = ref<<HtmlElementType> | null>(null)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<eventName>: [<paramName>: <ParamType>]` | Khai báo tên sự kiện kèm kiểu của từng tham số gửi lên Cha | Có | tuple TS |
| `<HtmlElementType> \| null` | Kiểu thẻ HTML thật (ví dụ `HTMLInputElement`, `HTMLButtonElement`) hoặc `null` lúc chưa mount | Có | union TS |
| `(null)` | Giá trị khởi tạo trước khi DOM được render | Có | `null` |

**Lớp 3. Ví dụ cụ thể** (form chỉnh sửa Todo có focus tự động và emit chặt kiểu)

```vue
<!-- src/components/TodoEditor.vue -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const emit = defineEmits<{
  save: [id: number, title: string]
  cancel: []
}>()

const draftTitle = ref('')
const inputEl = ref<HTMLInputElement | null>(null)

onMounted(() => inputEl.value?.focus())

function handleSave() {
  if (!draftTitle.value.trim()) return
  emit('save', 1, draftTitle.value.trim())
}
</script>

<template>
  <input ref="inputEl" v-model="draftTitle" />
  <button @click="handleSave">Save</button>
  <button @click="emit('cancel')">Cancel</button>
</template>
```

> Ghi chú: Với trường hợp phức tạp như truyền `ComponentPublicInstance` hay `PropType<T>` cho Options API, xem thêm trong tài liệu chính chủ `TypeScript with Composition API`.

## 4. Lỗi thường gặp

### Lỗi 1. Gán mặc định mảng/object trực tiếp trong `withDefaults`

```ts
// ❌ Sai: mảng mặc định không bọc trong factory function → các instance có thể dùng chung 1 mảng
withDefaults(defineProps<{ tags?: string[] }>(), {
  tags: [],
})

// ✅ Đúng: bọc bằng arrow function để mỗi component tạo một mảng riêng
withDefaults(defineProps<{ tags?: string[] }>(), {
  tags: () => [],
})
```

**Vì sao:** Giống `data()` trước đây, giá trị tham chiếu (`array`/`object`) mặc định cần được trả về từ hàm để tránh chia sẻ cùng một vùng nhớ giữa nhiều component.

### Lỗi 2. Quên dấu `| null` hoặc optional chaining `?.` cho template ref

```ts
// ❌ Sai: gọi thẳng .focus() không kiểm tra null (TS strict sẽ báo lỗi)
const inputEl = ref<HTMLInputElement | null>(null)
inputEl.value.focus()

// ✅ Đúng: dùng `?.` để an toàn khi phần tử chưa mount hoặc đang bị v-if ẩn
inputEl.value?.focus()
```

**Vì sao:** Khi component chưa mount (hoặc thẻ bị ẩn bởi `v-if`), `inputEl.value` luôn là `null`.

### Lỗi 3. Trộn chung runtime object và type argument trong `defineProps`

```ts
// ❌ Sai: không được vừa truyền generic <Props> vừa truyền object runtime cùng lúc
defineProps<{ title: string }>({
  title: { type: String },
})

// ✅ Đúng: chỉ dùng MỘT cách (ưu tiên type-based + withDefaults)
withDefaults(defineProps<{ title?: string }>(), { title: 'Untitled' })
```

**Vì sao:** Trình biên dịch Vue không cho phép khai báo hai nguồn kiểu cạnh tranh nhau trong cùng một lời gọi `defineProps`.

### Lỗi 4. Khai báo kiểu payload quá chung chung (`object` / `unknown`) thay vì interface cụ thể

```ts
// ❌ Kém an toàn: IDE không gợi ý được thuộc tính id hay title cho component Cha
const emit = defineEmits<{ save: [payload: object] }>()

// ✅ Đúng: khai báo đúng interface/type cụ thể
interface TodoPayload { id: number; title: string }
const emit = defineEmits<{ save: [payload: TodoPayload] }>()
```

**Vì sao:** Kiểu quá rộng (như `object` hoặc lạm dụng `any`) làm mất lợi ích gợi ý và bắt lỗi sớm của TypeScript ở cả component Cha lẫn Con.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Ưu tiên **type-based declaration** (`defineProps<Props>()`, `defineEmits<Emits>()`) để tận dụng kiểm tra kiểu strict của TypeScript.
- Dùng **`withDefaults()`** để đặt giá trị mặc định cho prop tuỳ chọn; nhớ bọc mảng/object mặc định trong arrow function `() => []`.
- Dùng named tuple syntax `[id: number, title: string]` cho `defineEmits` (Vue 3.3+) để vừa gọn vừa rõ tên tham số.
- Template ref trỏ tới phần tử DOM luôn khai báo dạng `ref<HTMLInputElement | null>(null)` và dùng `?.` khi truy cập.
- Không trộn runtime props với type-based props trong cùng một lời gọi; tuyệt đối tránh dùng `any`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html): đối chiếu typing `defineProps`, `withDefaults`, `defineEmits` và template refs ở mục 2–4.
- [Vue.js: `<script setup>` TypeScript Features](https://vuejs.org/api/sfc-script-setup.html): đối chiếu quy tắc compiler macro và named tuple emits ở mục 3.

Bài tiếp theo: **Part B — 13. Cài đặt và cấu hình Vue Router 4**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/13-router-setup.md
````markdown
---
title: "Cài đặt và cấu hình Vue Router 4 (createRouter, RouterView)"
level: core
course: vue
part: "Part B: Vue Router"
order: 13
goals:
  - "Hiểu client-side routing trong Single-Page Application (SPA) khác gì chuyển trang HTML truyền thống."
  - "Biết cài đặt vue-router@4, khai báo mảng routes và tạo instance bằng createRouter() + createWebHistory()."
  - "Biết đăng ký router bằng app.use(router) và hiển thị trang hiện tại bằng <RouterView />."
docs:
  - label: "Vue Router: Installation"
    url: "https://router.vuejs.org/installation.html"
  - label: "Vue Router: Getting Started"
    url: "https://router.vuejs.org/guide/"
quiz:
  - question: "Thẻ nào trong App.vue đóng vai trò là 'ô trống' để Vue Router render component ứng với URL hiện tại?"
    options: ["<RouterLink />", "<RouterView />", "<RouteOutlet />", "<slot name=\"route\" />"]
    answer: 1
    explanation: "<RouterView /> là vị trí hiển thị component tương ứng với route đang khớp. <RouterLink /> chỉ dùng để tạo đường dẫn chuyển trang."
  - question: "Trong src/main.ts, bạn phải gọi lệnh gì TRƯỚC app.mount('#app') để kích hoạt Vue Router cho toàn ứng dụng?"
    options: ["app.register(router)", "app.use(router)", "router.mount(app)", "provide('router', router)"]
    answer: 1
    explanation: "Vue Router là một plugin của Vue, nên cần gắn bằng app.use(router) trước khi mount."
  - question: "Khi dùng createWebHistory() trên production (như Vercel), điều gì xảy ra nếu người dùng bấm F5 ở trang con /users mà server chưa cấu hình fallback?"
    options: ["Trang tải lại bình thường", "Server có thể trả lỗi 404 vì không có file users.html thật trên ổ cứng", "Vue Router tự chuyển về hash mode", "Trình duyệt tự tạo file HTML"]
    answer: 1
    explanation: "HTML5 History Mode dùng URL sạch (/users), nên cần cấu hình server rewrite mọi đường dẫn về index.html (trên Vercel dùng vercel.json)."
---

## 1. Mục tiêu bài học

- **Hiểu** *client-side routing* trong SPA giúp đổi màn hình theo URL mà không tải lại cả trang web.
- **Biết** cài `vue-router@4`, cấu hình `routes` và tạo router bằng `createRouter()` + `createWebHistory()`.
- **Biết** gắn plugin vào ứng dụng với `app.use(router)` và đặt `<RouterView />` đúng chỗ trong `App.vue`.

## 2. Giải thích

### Vue Router là gì?

Ở Part A, mọi thứ chúng ta viết đều nằm gọn trong `App.vue`. Nhưng một ứng dụng thật luôn có nhiều trang: Trang chủ (`/`), Danh sách người dùng (`/users`), Chi tiết bài viết (`/posts`), Giới thiệu (`/about`). Trong **Single-Page Application (SPA)**, trình duyệt chỉ tải duy nhất một file `index.html`. **Vue Router** là thư viện định tuyến chính chủ giúp theo dõi URL trên thanh địa chỉ và tự động thay component tương ứng vào màn hình mà **không reload lại toàn bộ trang**.

Hãy tưởng tượng một **chiếc tivi có nhiều kênh**. Với web truyền thống (multi-page), mỗi lần bấm chuyển trang giống như bạn **tắt máy ra ngoài mua một cái tivi khác**. Với Vue Router, chiếc tivi (`App.vue` gồm thanh menu/navbar cố định) vẫn ở nguyên đó; **bảng kênh (`routes`)** ánh xạ số kênh (`/` → `HomeView`, `/users` → `UsersView`), còn màn hình hiển thị ở giữa chính là **`<RouterView />`**.

### Vì sao dùng `createWebHistory()`?

Vue Router 4 hỗ trợ hai chế độ lịch sử chính: `createWebHashHistory()` (URL có dấu `#`, ví dụ `/#/users`) và `createWebHistory()` (URL sạch đẹp, ví dụ `/users`). Trong dự án hiện đại deploy trên Vercel, Netlify hay Nginx, bạn hầu như luôn dùng **`createWebHistory()`** vì URL thân thiện với người dùng và SEO.

### So sánh nhanh: Traditional MPA vs SPA (Vue Router)

| Tiêu chí | Web nhiều trang (MPA) | SPA với Vue Router |
| --- | --- | --- |
| Khi chuyển trang | Trình duyệt tải lại cả HTML, CSS, JS | Chỉ đổi component bên trong `<RouterView />` |
| Thanh Navbar / Sidebar | Phải vẽ lại từ đầu mỗi lần | **Giữ nguyên**, không bị chớp tắt |
| Trạng thái (state) JS | Bị mất khi đổi trang | Giữ nguyên trong bộ nhớ |
| Yêu cầu server deploy | Có sẵn file từng trang | Cần rewrite fallback về `index.html` |

### Cài đặt

Nếu dự án chưa có Vue Router, cài bản 4 (dành cho Vue 3):

```bash
npm install vue-router@4
```

*(Hoặc khi tạo dự án mới bằng `npm create vue@latest`, chọn `Yes` ở mục Vue Router.)*

## 3. Cú pháp

### 3.1. Tạo router bằng `createRouter()` và `createWebHistory()`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import <ViewComponent> from '@/views/<ViewComponent>.vue'

const routes = [
  { path: '<urlPath>', name: '<routeName>', component: <ViewComponent> },
]

const <routerName> = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default <routerName>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `routes` | Mảng các bản ghi ánh xạ URL sang component hiển thị | Có | `RouteRecordRaw[]` |
| `path` | Đường dẫn URL (bắt đầu bằng `/`, ví dụ `/users`) | Có | `string` |
| `name` | Tên định danh route (giúp đổi URL mà không phải sửa nhiều chỗ) | Nên có | `string` |
| `component` | Component Vue sẽ hiển thị khi URL khớp | Có | component Vue |
| `history` | Chế độ quản lý lịch sử trình duyệt (`createWebHistory(...)`) | Có | `RouterHistory` |

**Đọc từ trái sang phải**

```
{ path: '/users', name: 'users', component: UsersView }
│ │               │              └─ component hiển thị trong <RouterView />
│ │               └─ tên duy nhất để điều hướng bằng { name: 'users' }
│ └─ đường dẫn URL cần khớp trên thanh địa chỉ
└─ một bản ghi route (RouteRecordRaw) trong mảng routes
```

**Lớp 3a. Ví dụ tối thiểu** (`src/router/index.ts`)

```ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', name: 'home', component: HomeView }],
})

export default router
```

**Lớp 3b. Ví dụ thực tế** (nhiều trang: Home, Users, Todos + bắt đường dẫn không tồn tại)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import UsersView from '@/views/UsersView.vue'
import TodosView from '@/views/TodosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/users', name: 'users', component: UsersView },
    { path: '/todos', name: 'todos', component: TodosView },
  ],
})

export default router
```

### 3.2. Đăng ký router và đặt `<RouterView />`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
```

```vue
<!-- src/App.vue -->
<template>
  <header><!-- Thanh menu cố định --></header>
  <main>
    <RouterView />
  </main>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `app.use(router)` | Cài plugin Vue Router vào app (mở khoá `<RouterView>`, `<RouterLink>`, `useRoute`, `useRouter`) | Có | gọi trước `.mount()` |
| `<RouterView />` | Component giữ chỗ render view khớp với URL hiện tại | Có | thẻ Vue |

**Lớp 3. Ví dụ cụ thể** (`App.vue` hoàn chỉnh kèm thanh điều hướng)

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/users">Users</RouterLink>
    <RouterLink to="/todos">Todos</RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
</template>
```

> Ghi chú: Với các route động như `/users/:id`, chúng ta sẽ học ở **bài 14**; cách dùng nâng cao của `<RouterLink>` và `useRouter()` sẽ học ở **bài 16**.

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `app.use(router)` SAU `app.mount('#app')`

```ts
// ❌ Sai: mount xong mới gắn router → <RouterView /> chưa hiểu là gì khi render lần đầu
const app = createApp(App)
app.mount('#app')
app.use(router)

// ✅ Đúng: luôn gắn router TRƯỚC khi mount
const app = createApp(App)
app.use(router)
app.mount('#app')
```

**Vì sao:** Vue cần plugin router sẵn sàng trước khi biên dịch và render cây component gốc lần đầu.

### Lỗi 2. Quên đặt `<RouterView />` trong `App.vue`

```vue
<!-- ❌ Sai: đổi URL nhưng màn hình không hiển thị view nào cả -->
<template>
  <nav>
    <RouterLink to="/users">Users</RouterLink>
  </nav>
</template>

<!-- ✅ Đúng: phải có <RouterView /> để render component con tương ứng -->
<template>
  <nav><RouterLink to="/users">Users</RouterLink></nav>
  <RouterView />
</template>
```

**Vì sao:** `<RouterView />` chính là nơi Vue Router gắn component khớp với URL hiện tại.

### Lỗi 3. Dùng thẻ `<a href="/users">` thường thay vì `<RouterLink>`

```vue
<!-- ❌ Sai: làm trình duyệt reload lại toàn bộ trang web như web cổ điển -->
<a href="/users">Users</a>

<!-- ✅ Đúng: dùng <RouterLink> để chuyển trang mượt kiểu SPA -->
<RouterLink to="/users">Users</RouterLink>
```

**Vì sao:** Thẻ `<a>` mặc định kích hoạt tải lại trang từ server, làm mất toàn bộ state trong bộ nhớ JS.

### Lỗi 4. Quên dấu `/` ở đầu `path` của route cấp cao nhất

```ts
// ❌ Sai: path gốc thiếu dấu / dẫn đến không khớp URL chuẩn
const routes = [{ path: 'users', component: UsersView }]

// ✅ Đúng: route top-level luôn bắt đầu bằng /
const routes = [{ path: '/users', component: UsersView }]
```

**Vì sao:** Chỉ các route con (`children`, học ở bài 15) mới viết đường dẫn tương đối không có `/` ở đầu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Vue Router 4** là thư viện định tuyến chính chủ cho Vue 3 giúp xây dựng SPA mượt mà không tải lại trang.
- Khai báo router ở `src/router/index.ts` bằng `createRouter({ history: createWebHistory(), routes })`.
- Gọi **`app.use(router)` trước `app.mount('#app')`** trong `src/main.ts`.
- Đặt **`<RouterView />`** ở nơi muốn hiển thị nội dung từng trang, và dùng **`<RouterLink to="...">`** để điều hướng nội bộ.
- Khi deploy URL sạch (`createWebHistory`), nhớ cấu hình server fallback về `index.html`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Installation](https://router.vuejs.org/installation.html): đối chiếu lệnh cài đặt `vue-router@4` ở mục 2.
- [Vue Router: Getting Started](https://router.vuejs.org/guide/): đối chiếu `createRouter`, `createWebHistory`, `app.use(router)`, `<RouterLink>` và `<RouterView>` ở mục 3–4.

Bài tiếp theo: **14. Dynamic Routes (`:id` và `useRoute`)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/14-dynamic-routes.md
````markdown
---
title: "Dynamic Routes: Đường dẫn động (:id), useRoute() và trang 404"
level: core
course: vue
part: "Part B: Vue Router"
order: 14
goals:
  - "Hiểu cách dùng dynamic segment (:id) để nhiều URL khác nhau dùng chung một view component."
  - "Biết đọc tham số URL (params) bằng useRoute() và xử lý đúng khi param thay đổi trên cùng component."
  - "Biết cấu hình catch-all route /:pathMatch(.*)* để bắt các đường dẫn không tồn tại (trang 404)."
docs:
  - label: "Vue Router: Dynamic Route Matching"
    url: "https://router.vuejs.org/guide/essentials/dynamic-matching.html"
  - label: "Vue Router: Passing Props to Route Components"
    url: "https://router.vuejs.org/guide/essentials/passing-props.html"
quiz:
  - question: "Với route { path: '/users/:id', component: UserDetailView }, khi truy cập /users/42 thì route.params.id có giá trị và kiểu gì?"
    options: ["Số 42 (number)", "Chuỗi '42' (string)", "Object { id: 42 }", "undefined"]
    answer: 1
    explanation: "Mọi tham số đọc từ URL qua route.params luôn là string (hoặc string[]). Bạn cần Number(route.params.id) nếu muốn dùng dạng số."
  - question: "Khi người dùng chuyển từ /users/1 sang /users/2 (dùng chung UserDetailView), vì sao onMounted() KHÔNG chạy lại?"
    options: ["Vì Vue Router bị lỗi cache", "Vì Vue Router tái sử dụng lại chính instance UserDetailView hiện có cho hiệu năng tốt hơn", "Vì /users/2 không phải route động", "Vì useRoute() chỉ chạy 1 lần"]
    answer: 1
    explanation: "Component được giữ nguyên nên lifecycle hooks như onMounted không chạy lại. Hãy dùng watch(() => route.params.id, ..., { immediate: true }) để tải lại dữ liệu."
  - question: "Đường dẫn nào dùng để bắt mọi URL không khớp (trang 404 Not Found) trong Vue Router 4?"
    options: ["path: '*'", "path: '/404'", "path: '/:pathMatch(.*)*'", "path: '/not-found/:all'"]
    answer: 2
    explanation: "Vue Router 4 bỏ wildcard '*' cũ và dùng custom regex parameter /:pathMatch(.*)* cho catch-all route."
---

## 1. Mục tiêu bài học

- **Hiểu** cách khai báo *dynamic segment* (`:id`, `:slug`) để một component phục vụ hàng nghìn bản ghi User/Post.
- **Biết** đọc `route.params` bằng `useRoute()` và dùng `watch()` để tải lại dữ liệu khi người dùng chuyển giữa `/users/1` → `/users/2`.
- **Biết** tạo route bắt lỗi 404 bằng `/:pathMatch(.*)*` trong Vue Router 4.

## 2. Giải thích

### Dynamic Route là gì?

Ở bài 13, bạn đã khai báo các đường dẫn tĩnh như `/users` hay `/todos`. Nhưng nếu ứng dụng có 1.000 người dùng (`/users/1`, `/users/2`, ... `/users/1000`), chắc chắn bạn không thể tạo 1.000 file component và 1.000 dòng route riêng lẻ. **Dynamic Route** giải quyết việc này bằng cách đánh dấu một phần URL là biến động (bắt đầu bằng dấu hai chấm `:`), ví dụ `/users/:id`.

Hãy tưởng tượng một **tấm biển chỉ đường có khe lắp số phòng**. Bạn không in riêng 100 tấm biển khác nhau; bạn chỉ dùng **một mẫu phòng duy nhất (`UserDetailView.vue`)** và thay đổi số phòng gắn trên URL (`1`, `2`, `42`). Mỗi lần khách gõ đúng số phòng nào, `useRoute()` đọc con số đó ra để gọi API lấy đúng thông tin người dùng tương ứng.

### Vì sao chuyển từ `/users/1` sang `/users/2` thì `onMounted` không chạy lại?

Khi người dùng bấm từ trang hồ sơ User #1 sang hồ sơ User #2, cả hai URL đều trỏ vào cùng component `UserDetailView.vue`. Để tiết kiệm công sức huỷ rồi dựng lại DOM, Vue Router **tái sử dụng** chính component instance đang mở. Hệ quả rất dễ bị bug nếu không biết: `onMounted()` chỉ chạy 1 lần lúc vào `/users/1`, còn khi đổi sang `/users/2` nó không chạy nữa — dữ liệu cũ sẽ đứng yên trên màn hình nếu bạn không `watch(() => route.params.id, ...)`.

### So sánh nhanh: Static Route vs Dynamic Route

| Tiêu chí | Static Route (`/users`) | Dynamic Route (`/users/:id`) |
| --- | --- | --- |
| Số URL khớp | Chỉ đúng 1 URL | Vô số URL theo khuôn mẫu |
| Đọc giá trị trên URL | Không có param | Qua `route.params.id` (`useRoute()`) |
| Chuyển giữa 2 URL cùng component | Khác component nên luôn mount mới | **Tái sử dụng instance** → cần `watch` param |
| Ví dụ thực tế | `/`, `/users`, `/settings` | `/users/:id`, `/posts/:slug` |

## 3. Cú pháp

### 3.1. Khai báo Dynamic Route và Catch-all 404

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
const routes = [
  { path: '/<resource>/:<paramName>', name: '<routeName>', component: <DetailView> },
  // Đặt cuối mảng routes để bắt mọi URL không khớp
  { path: '/:pathMatch(.*)*', name: 'not-found', component: <NotFoundView> },
]
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:<paramName>` | Dynamic segment bắt phần URL tương ứng và gán vào `route.params` | Có | chuỗi tên param |
| `<DetailView>` | Component dùng chung cho mọi giá trị của param | Có | component Vue |
| `/:pathMatch(.*)*` | Catch-all route chuẩn Vue Router 4 khớp mọi URL sai | Nên có | regex route |

**Đọc từ trái sang phải**

```
{ path: '/users/:id', name: 'user-detail', component: UserDetailView }
│ │      │      │                          └─ view nhận giá trị id qua useRoute().params.id
│ │      │      └─ dynamic segment (ví dụ /users/42 → params.id === '42')
│ │      └─ phần đường dẫn cố định
│ └─ khuôn mẫu URL
└─ bản ghi route
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import UserDetailView from '@/views/UserDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/users/:id', name: 'user-detail', component: UserDetailView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})
```

**Lớp 3b. Ví dụ thực tế** (gồm cả `params` lẫn `query` như `/users?page=2`)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '@/views/UsersView.vue'
import UserDetailView from '@/views/UserDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/users', name: 'users', component: UsersView },
    { path: '/users/:id', name: 'user-detail', component: UserDetailView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})
```

### 3.2. Đọc `route.params` bằng `useRoute()` và phản ứng khi đổi URL

**Lớp 1. Cú pháp tổng quát**

```ts
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

watch(
  () => route.params.<paramName>,
  (<newParam>) => {
    // Tải dữ liệu mới ứng với <newParam>
  },
  { immediate: true },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `useRoute()` | Composable trả về đối tượng reactive mô tả URL hiện tại | Có | `RouteLocationNormalizedLoaded` |
| `() => route.params.<paramName>` | Getter function để `watch` theo dõi khi param đổi | Có | `() => string \| string[]` |
| `{ immediate: true }` | Chạy ngay lần đầu khi vừa mở trang (thay cho `onMounted`) | Rất nên có | `boolean` |

**Lớp 3a. Ví dụ tối thiểu** (hiển thị thẳng `id` trên template)

```vue
<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <h1>User #{{ route.params.id }}</h1>
</template>
```

**Lớp 3b. Ví dụ thực tế** (tự tải lại thông tin User khi đổi từ `/users/1` sang `/users/2`)

```vue
<!-- src/views/UserDetailView.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userName = ref('')
const isLoading = ref(false)

watch(
  () => route.params.id,
  async (rawId) => {
    const id = Array.isArray(rawId) ? rawId[0] : rawId
    if (!id) return
    isLoading.value = true
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const data = (await res.json()) as { name?: string }
    userName.value = data.name ?? 'Unknown'
    isLoading.value = false
  },
  { immediate: true },
)
</script>
<template><p v-if="isLoading">Loading...</p><h2 v-else>{{ userName }}</h2></template>
```

> Ghi chú: Với các tính năng ít dùng hơn như custom regex cho param (`/:id(\\d+)`), optional param (`/:id?`), hoặc `props: true` để truyền param thẳng vào `defineProps`, xem thêm ở tài liệu chính chủ `Dynamic Route Matching` và `Passing Props`.

## 4. Lỗi thường gặp

### Lỗi 1. Chỉ gọi API trong `onMounted()` mà không `watch()` param

```ts
// ❌ Sai: chuyển từ /users/1 sang /users/2, giao diện vẫn hiện dữ liệu User #1
onMounted(async () => {
  await loadUser(String(route.params.id))
})

// ✅ Đúng: dùng watch kèm immediate: true
watch(
  () => route.params.id,
  (id) => { loadUser(String(id)) },
  { immediate: true },
)
```

**Vì sao:** Vue Router tái sử dụng instance component khi đổi param trên cùng route, nên `onMounted` chỉ chạy duy nhất lần đầu.

### Lỗi 2. Tưởng `route.params.id` là `number`

```ts
// ❌ Sai: so sánh strict `===` giữa string '1' và number 1 luôn trả về false
if (route.params.id === 1) { /* không bao giờ chạy! */ }

// ✅ Đúng: chuyển sang Number hoặc so sánh chuỗi
if (Number(route.params.id) === 1) { /* chạy đúng */ }
```

**Vì sao:** Mọi tham số trích từ URL đều có kiểu `string` (hoặc `string[]` với repeatable param).

### Lỗi 3. Dùng cú pháp `path: '*'` của Vue Router 3 cho trang 404

```ts
// ❌ Sai: báo lỗi runtime trong Vue Router 4
{ path: '*', component: NotFoundView }

// ✅ Đúng: dùng custom regex catch-all chuẩn Vue Router 4
{ path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
```

**Vì sao:** Vue Router 4 đã bỏ wildcard `*` đơn giản để đồng nhất với cơ chế regex chuẩn của route.

### Lỗi 4. Nhầm `useRoute()` với `useRouter()`

```ts
// ❌ Sai: useRouter() dùng để ĐIỀU HƯỚNG (push/replace), không giữ params hiện tại
const router = useRouter()
console.log(router.params.id) // Lỗi TS!

// ✅ Đúng: dùng useRoute() để ĐỌC thông tin URL hiện tại
const route = useRoute()
console.log(route.params.id)
```

**Vì sao:** Nhớ mẹo ngắn: **`useRoute`** (không có `r` cuối) là *thông tin route đang đứng*; **`useRouter`** (có `r` cuối) là *bộ điều khiển chuyển trang*.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **dynamic segment** `:id` (ví dụ `/users/:id`) để nhiều URL cùng dùng chung một view component.
- Dùng **`useRoute()`** để đọc `route.params.id`; lưu ý giá trị từ URL luôn là **`string`** (hoặc `string[]`).
- Vì Vue Router tái sử dụng component khi đổi param, hãy dùng **`watch(() => route.params.id, ..., { immediate: true })`** thay vì chỉ `onMounted`.
- Route 404 chuẩn Vue Router 4 viết là **`{ path: '/:pathMatch(.*)*', component: NotFoundView }`**.
- Phân biệt rõ: `useRoute()` để **đọc** URL hiện tại, `useRouter()` để **điều hướng**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Dynamic Route Matching](https://router.vuejs.org/guide/essentials/dynamic-matching.html): đối chiếu cú pháp `:id`, `route.params`, phản ứng khi param đổi và catch-all `/:pathMatch(.*)*` ở mục 2–4.
- [Vue Router: Passing Props to Route Components](https://router.vuejs.org/guide/essentials/passing-props.html): đối chiếu cách tuỳ chọn truyền params thành props ở ghi chú mục 3.2.

Bài tiếp theo: **15. Nested Routes (`children` và `<RouterView />` lồng nhau)**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/15-nested-routes.md
````markdown
---
title: "Nested Routes: Route lồng nhau với children và <RouterView />"
level: core
course: vue
part: "Part B: Vue Router"
order: 15
goals:
  - "Hiểu khi nào dùng Nested Routes (ví dụ layout có sidebar/tab cố định và chỉ thay phần nội dung con bên trong)."
  - "Biết cấu hình mảng children với path tương đối (không có '/' ở đầu) và route con mặc định (path: '')."
  - "Biết đặt <RouterView /> lồng bên trong component Cha để hiển thị đúng các route con."
docs:
  - label: "Vue Router: Nested Routes"
    url: "https://router.vuejs.org/guide/essentials/nested-routes.html"
  - label: "Vue Router: Getting Started"
    url: "https://router.vuejs.org/guide/"
quiz:
  - question: "Với route cha path: '/users/:id', route con nào dưới đây khớp đúng URL /users/1/posts?"
    options: ["path: '/posts'", "path: 'posts'", "path: '/users/posts'", "path: './posts'"]
    answer: 1
    explanation: "Trong mảng children, đường dẫn con viết tương đối KHÔNG có dấu `/` ở đầu. Nếu viết '/posts', Vue Router hiểu là URL gốc /posts."
  - question: "Muốn hiển thị một component con mặc định ngay khi người dùng vào /users/1 (chưa chọn tab con nào), bạn khai báo path của route con đó là gì?"
    options: ["path: '/'", "path: 'index'", "path: '' (chuỗi rỗng)", "path: 'default'"]
    answer: 2
    explanation: "Route con có path: '' đóng vai trò mặc định bên trong <RouterView /> của component cha."
  - question: "Vì sao bạn đã cấu hình đúng children trong router nhưng khi truy cập /users/1/posts vẫn không thấy component con hiện ra?"
    options: ["Do thiếu <RouterView /> bên trong component cha UserLayout.vue", "Do chưa cài Pinia", "Do Vue Router chỉ hỗ trợ 1 cấp route", "Do phải dùng <RouterLink> thay cho children"]
    answer: 0
    explanation: "Mỗi cấp route lồng nhau cần một thẻ <RouterView /> tương ứng trong component cha để làm chỗ gắn component con."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của *Nested Routes* khi xây dựng bố cục nhiều tầng (Dashboard có sidebar cố định, trang User có các tab Hồ sơ / Bài viết).
- **Biết** khai báo mảng `children` với đường dẫn tương đối và route con mặc định (`path: ''`).
- **Biết** đặt `<RouterView />` bên trong component Cha để hiển thị đúng các trang con.

## 2. Giải thích

### Nested Routes là gì?

Hầu hết ứng dụng thực tế không phải lúc nào cũng thay toàn bộ màn hình khi đổi URL. Ví dụ trong trang cá nhân của một User: URL `/users/1/profile` và `/users/1/posts` đều **giữ nguyên phần đầu (tên User, avatar, thanh tab)**, và chỉ thay đổi vùng nội dung phía dưới giữa *Hồ sơ* và *Bài viết*. Tương tự, trang `/dashboard/users` và `/dashboard/todos` đều giữ nguyên thanh sidebar bên trái. **Nested Routes** cho phép bạn diễn đạt cấu trúc lồng nhau này ngay trong cấu hình router.

Hãy tưởng tượng một **bộ hộp lồng nhau (búp bê Nga)**. Hộp ngoài cùng là **`App.vue`** (chứa Navbar trên cùng và `<RouterView />` cấp 1). Hộp ở giữa là **`UserLayout.vue`** (chứa thông tin User + thanh Tab + `<RouterView />` cấp 2). Hộp trong cùng là **`UserProfile.vue`** hoặc **`UserPosts.vue`**. Khi URL đổi từ `/users/1/profile` sang `/users/1/posts`, chỉ có chiếc hộp trong cùng được tráo ra — hai hộp bên ngoài đứng yên nguyên vẹn.

### Vì sao không lặp lại layout bằng tay trong từng trang con?

Nếu không dùng `children`, bạn sẽ phải import `UserHeader` và `UserTabs` vào đầu cả `UserProfile.vue`, `UserPosts.vue`, `UserTodos.vue`. Mỗi khi đổi tab, cả header lẫn tabs lại bị huỷ và dựng lại (mất vị trí cuộn, có thể gọi lại API thông tin User). Nested Routes giải quyết triệt để vấn đề đó.

### So sánh nhanh: Flat Routes vs Nested Routes

| Tiêu chí | Flat Routes (ngang hàng) | Nested Routes (`children`) |
| --- | --- | --- |
| Cấu hình `routes` | `/users/:id/profile`, `/users/:id/posts` tách rời | Chung cha `/users/:id`, khai báo `children: [...]` |
| Layout chung (Header / Sidebar) | Phải import lặp lại ở từng View | **Viết 1 lần** trong component Cha |
| Khi chuyển giữa 2 tab con | Dựng lại toàn bộ màn hình | Chỉ thay `<RouterView />` bên trong Cha |
| Số thẻ `<RouterView />` | Chỉ 1 thẻ ở `App.vue` | Mỗi cấp Cha thêm 1 `<RouterView />` riêng |

## 3. Cú pháp

### 3.1. Khai báo `children` trong `routes`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
const routes = [
  {
    path: '/<parentPath>',
    component: <ParentLayout>,
    children: [
      { path: '', name: '<defaultChildName>', component: <DefaultChildView> },
      { path: '<childSegment>', name: '<childName>', component: <ChildView> },
    ],
  },
]
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `path: '/<parentPath>'` | Tiền tố URL chung cho cả Cha lẫn các Con (bắt đầu bằng `/`) | Có | `string` |
| `component: <ParentLayout>` | Component khung bao ngoài (phải có `<RouterView />` bên trong) | Có | component Vue |
| `children` | Mảng các route con sẽ render bên trong `<RouterView />` của Cha | Có | `RouteRecordRaw[]` |
| `path: ''` | Route con mặc định khi người dùng truy cập đúng URL của Cha | Tuỳ chọn | chuỗi rỗng |
| `path: '<childSegment>'` | Đường dẫn tương đối **KHÔNG có `/` ở đầu** (tự ghép sau cha) | Có | `string` |

**Đọc từ trái sang phải**

```
{ path: 'posts', name: 'user-posts', component: UserPosts }
│ │              │                   └─ render vào <RouterView /> trong UserLayout
│ │              └─ tên duy nhất (nên đặt khác với route khác trong toàn app)
│ └─ KHÔNG có `/` ở đầu → tự ghép thành /users/:id/posts
└─ bản ghi route nằm trong mảng `children` của route /users/:id
```

**Lớp 3a. Ví dụ tối thiểu** (trang `/users/:id` có 2 tab con)

```ts
// src/router/index.ts
import UserLayout from '@/views/UserLayout.vue'
import UserProfile from '@/views/UserProfile.vue'
import UserPosts from '@/views/UserPosts.vue'

const routes = [
  {
    path: '/users/:id',
    component: UserLayout,
    children: [
      { path: '', name: 'user-profile', component: UserProfile },
      { path: 'posts', name: 'user-posts', component: UserPosts },
    ],
  },
]
```

**Lớp 3b. Ví dụ thực tế** (Dashboard có sidebar cố định và 2 trang con `users`, `todos`)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/views/DashboardLayout.vue'
import DashboardOverview from '@/views/DashboardOverview.vue'
import UsersView from '@/views/UsersView.vue'
import TodosView from '@/views/TodosView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/dashboard',
      component: DashboardLayout,
      children: [
        { path: '', name: 'dashboard-home', component: DashboardOverview },
        { path: 'users', name: 'dashboard-users', component: UsersView },
        { path: 'todos', name: 'dashboard-todos', component: TodosView },
      ],
    },
  ],
})
```

### 3.2. Đặt `<RouterView />` lồng bên trong component Cha

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- <ParentLayout>.vue -->
<template>
  <div class="layout">
    <nav><!-- Thanh tab hoặc sidebar dùng chung --></nav>
    <section class="content">
      <RouterView />
    </section>
  </div>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<nav>` | Khu vực dùng chung (sidebar, header user, thanh tab) giữ nguyên khi đổi trang con | Tuỳ bố cục | HTML / `<RouterLink>` |
| `<RouterView />` | Điểm gắn component con (`DashboardOverview`, `UsersView`, `TodosView`...) | **Bắt buộc** | thẻ Vue Router |

**Lớp 3. Ví dụ cụ thể** (`UserLayout.vue` hiển thị tab Hồ sơ và Bài viết cho đúng `userId`)

```vue
<!-- src/views/UserLayout.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
const userId = computed(() => String(route.params.id ?? ''))
</script>

<template>
  <div class="user-page">
    <h1>User #{{ userId }}</h1>
    <nav class="tabs">
      <RouterLink :to="`/users/${userId}`">Profile</RouterLink>
      <RouterLink :to="`/users/${userId}/posts`">Posts</RouterLink>
    </nav>
    <div class="tab-content">
      <RouterView />
    </div>
  </div>
</template>
```

> Ghi chú: Với tính năng ít dùng hơn như hiển thị nhiều `<RouterView name="...">` song song (*Named Views*), xem thêm trong tài liệu chính chủ `Vue Router`.

## 4. Lỗi thường gặp

### Lỗi 1. Thêm dấu `/` ở đầu `path` của route con trong `children`

```ts
// ❌ Sai: có dấu `/` ở đầu → Vue Router coi là đường dẫn gốc `/posts`, KHÔNG phải `/users/:id/posts`
children: [
  { path: '/posts', component: UserPosts },
]

// ✅ Đúng: bỏ dấu `/` ở đầu để nối tương đối sau path của cha
children: [
  { path: 'posts', component: UserPosts },
]
```

**Vì sao:** Trong Vue Router, mọi `path` bắt đầu bằng `/` luôn được hiểu là đường dẫn tuyệt đối tính từ gốc tên miền.

### Lỗi 2. Quên đặt `<RouterView />` bên trong component Cha

```vue
<!-- ❌ Sai: UserLayout.vue chỉ có thanh tab, không có <RouterView /> -->
<template>
  <nav>
    <RouterLink to="/users/1/posts">Posts</RouterLink>
  </nav>
</template>

<!-- ✅ Đúng: đặt <RouterView /> tại nơi muốn hiện UserProfile / UserPosts -->
<template>
  <nav><RouterLink to="/users/1/posts">Posts</RouterLink></nav>
  <RouterView />
</template>
```

**Vì sao:** `<RouterView />` trong `App.vue` chỉ render cấp 1 (`UserLayout`). Component con cấp 2 bắt buộc phải có một `<RouterView />` riêng nằm bên trong `UserLayout`.

### Lỗi 3. Đặt `name` ở route Cha khi đã có route con mặc định `path: ''`

```ts
// ❌ Dễ nhầm: điều hướng bằng { name: 'user' } sẽ không hiển thị route con mặc định `path: ''`
{
  path: '/users/:id',
  name: 'user',
  component: UserLayout,
  children: [{ path: '', name: 'user-profile', component: UserProfile }],
}

// ✅ Đúng: đặt name ở route con mặc định `user-profile` và điều hướng tới tên đó
{
  path: '/users/:id',
  component: UserLayout,
  children: [{ path: '', name: 'user-profile', component: UserProfile }],
}
```

**Vì sao:** Theo tài liệu chính chủ Vue Router, khi điều hướng bằng `name` của route cha, route con mặc định (`path: ''`) sẽ không tự render.

### Lỗi 4. Đặt trùng `name` giữa hai route con khác nhau

```ts
// ❌ Sai: hai route ở hai nhánh khác nhau cùng tên 'overview' sẽ ghi đè nhau
children: [{ path: '', name: 'overview', component: UsersOverview }]
// Ở nhóm khác:
children: [{ path: '', name: 'overview', component: TodosOverview }]

// ✅ Đúng: đặt tên rõ ràng theo tiền tố nhóm cha
children: [{ path: '', name: 'users-overview', component: UsersOverview }]
children: [{ path: '', name: 'todos-overview', component: TodosOverview }]
```

**Vì sao:** Tên route (`name`) là duy nhất trên toàn bộ instance router, không phân theo phạm vi cha–con.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Nested Routes** (`children`) giúp tái sử dụng layout cha (Sidebar, Header, Tabs) và chỉ thay nội dung con bên trong.
- Đường dẫn của route con trong `children` viết tương đối, **KHÔNG có `/` ở đầu** (`path: 'posts'`).
- Dùng **`path: ''`** cho route con mặc định; khi đó hãy đặt `name` ở route con thay vì ở route cha.
- Component Cha bắt buộc phải có thẻ **`<RouterView />`** riêng để hiển thị các route con.
- Luôn đặt `name` route duy nhất trong toàn bộ ứng dụng (ví dụ `user-profile`, `user-posts`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Nested Routes](https://router.vuejs.org/guide/essentials/nested-routes.html): đối chiếu `children`, `<RouterView />` lồng nhau, path tương đối không `/` và route con mặc định `path: ''` ở mục 2–4.
- [Vue Router: Getting Started](https://router.vuejs.org/guide/): đối chiếu cách gắn `<RouterView />` gốc ở `App.vue` liên quan đến ví dụ mục 2.

Bài tiếp theo: **16. Điều hướng bằng `<RouterLink>` và `useRouter()`**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/lessons/16-navigation.md
````markdown
---
title: "Điều hướng: RouterLink và useRouter"
level: core
course: vue
part: "Part B: Vue Router"
order: 16
goals:
  - "Hiểu khi nào dùng <RouterLink> (link khai báo trong template) và khi nào dùng useRouter() (điều hướng trong script sau một sự kiện)."
  - "Biết viết <RouterLink> với to dạng chuỗi và dạng object { name, params, query }, đồng thời nhận ra class active."
  - "Tự gọi được router.push, router.replace và router.back, tránh lỗi params bị bỏ qua khi đã truyền path."
docs:
  - label: "Vue Router: Programmatic Navigation"
    url: "https://router.vuejs.org/guide/essentials/navigation.html"
  - label: "Vue Router: Named Routes"
    url: "https://router.vuejs.org/guide/essentials/named-routes.html"
  - label: "Vue Router: Composition API"
    url: "https://router.vuejs.org/guide/advanced/composition-api.html"
quiz:
  - question: "Bấm một <RouterLink> tương đương với lời gọi nào?"
    options: ["router.replace(...)", "router.push(...)", "router.go(-1)", "router.back()"]
    answer: 1
    explanation: "Tài liệu Vue Router nói rõ: bấm <RouterLink> chính là gọi router.push. Lịch sử trình duyệt được thêm một mục mới, nên nút Back quay lại được trang trước."
  - question: "router.push({ path: '/users', params: { id: '1' } }) đưa trình duyệt tới URL nào?"
    options: ["/users/1", "/users?id=1", "/users", "/users/1?id=1"]
    answer: 2
    explanation: "Khi object đã có path, params bị bỏ qua. Muốn ghép id vào URL hãy dùng name kèm params, hoặc tự viết đủ path '/users/1'."
  - question: "Sau khi lưu form, bạn muốn tới trang User mà nút Back không quay lại form nữa. Bạn gọi hàm nào?"
    options: ["router.push(...)", "router.replace(...)", "router.forward()", "router.go(1)"]
    answer: 1
    explanation: "router.replace đổi URL nhưng không thêm mục lịch sử mới. router.push thì thêm một mục, nên Back sẽ quay lại form."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào dùng `<RouterLink>` và khi nào dùng `useRouter()`.
- **Biết** viết link bằng chuỗi hoặc object `{ name, params, query }`, và đọc class active trên link đang khớp.
- **Tự gọi** được `router.push`, `router.replace` và `router.back` đúng tình huống.

## 2. Giải thích

### Hai cách đổi trang, một ý nghĩa

Ở bài trước, URL đã khớp đúng component. Bài này trả lời câu hỏi tiếp theo: **làm sao người dùng (hoặc code của bạn) chuyển sang URL đó**. Vue Router có hai cửa:

- **`<RouterLink>`** viết trong template. Nó render thành thẻ `<a href="...">` thật. Người dùng bấm thì chuyển trang, không tải lại cả `index.html`.
- **`useRouter()`** lấy instance router trong `<script setup>`. Bạn gọi `router.push(...)` khi việc chuyển trang phụ thuộc vào code: lưu xong, bấm nút, request thành công.

Hai cửa này là một. Tài liệu chính chủ nói: bấm `<RouterLink :to="...">` tương đương gọi `router.push(...)`.

Hãy hình dung một toà nhà. **`<RouterLink>`** là **biển chỉ đường gắn sẵn trên tường**: ai đi ngang cũng thấy, bấm là vào đúng phòng. **`router.push`** là **bạn gọi lễ tân sau khi xong một việc** ("đã lưu Todo, đưa tôi sang trang chi tiết"). Cả hai đều dẫn tới cùng một hành lang URL. Khác nhau ở chỗ biển thì khai báo trước, còn cuộc gọi thì xảy ra lúc chạy.

### Vì sao không dùng thẻ `<a href>` thường?

`<a href="/users/1">` bắt trình duyệt **tải lại trang**. SPA mất state, gọi lại API, nháy trắng. `<RouterLink>` vẫn là thẻ `<a>` (nên Ctrl+click, click phải, `target="_blank"` vẫn mở tab mới như link bình thường), nhưng click trái thì Vue Router chặn tải lại và chỉ đổi component trong `<RouterView />`.

`useRouter()` tồn tại vì Composition API không có `this.$router`. Bạn gọi composable **một lần ở đầu `<script setup>`**, giữ biến `router`, rồi dùng trong hàm xử lý sự kiện. Đọc URL hiện tại vẫn là `useRoute()` (bài dynamic routes). Đổi URL là `useRouter()`.

### So sánh nhanh

| Cách | Khi nào dùng | Lịch sử trình duyệt |
| --- | --- | --- |
| `<RouterLink :to="...">` | Menu, danh sách User, tab — link biết trước | Thêm một mục (`push`) |
| `<RouterLink replace>` | Link mà Back không nên quay lại trang này | Ghi đè mục hiện tại |
| `router.push(...)` | Sau submit, sau `await`, trong hàm | Thêm một mục |
| `router.replace(...)` | Sau đăng nhập, sau lưu form | Ghi đè mục hiện tại |
| `router.back()` | Nút "Quay lại" | Lùi một mục, giống nút Back |

`router.push`, `router.replace` và `router.go` trả về một **Promise**. Promise đó xong khi điều hướng kết thúc, và reject nếu điều hướng không thành công. Với nút bấm thường bạn không cần `await`. Khi bạn `await`, hãy bọc `try/catch` nếu cần biết thành công hay thất bại.

> Lưu ý: tuỳ biến thẻ gốc bằng prop `custom` và `v-slot`, hoặc composable `useLink`, là phần ít dùng. Bài này không dạy. Đối chiếu ở trang Composition API trong mục 7.

## 3. Cú pháp

### 3.1. `<RouterLink>` với `to` chuỗi hoặc object

**Lớp 1. Cú pháp tổng quát**

```vue
<RouterLink to="/<path>"><linkLabel></RouterLink>

<RouterLink
  :to="{
    name: '<routeName>',
    params: { <paramName>: '<paramValue>' },
    query: { <queryKey>: '<queryValue>' },
  }"
>
  <linkLabel>
</RouterLink>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<path>` | Đường dẫn viết tay, bắt đầu bằng `/` | Một trong hai: chuỗi hoặc object | `string` |
| `<routeName>` | Tên `name` đã khai báo trong `routes` | Nên dùng thay cho `path` cứng | `string` |
| `<paramName>` / `<paramValue>` | Đoạn động trên URL, ví dụ `id` của User | Khi route có param | `string` hoặc `number` |
| `<queryKey>` / `<queryValue>` | Phần sau dấu `?`, ví dụ `?tab=posts` | Tuỳ chọn | `string` |
| `<linkLabel>` | Chữ người dùng nhìn thấy trên link | Có | chữ hoặc element con |

Dấu `:` trong `:to` là `v-bind` (đã gặp ở Part A): giá trị bên phải là biểu thức JavaScript. Viết `to="/users"` (không có `:`) thì Vue hiểu cả cụm là chuỗi.

Khi link khớp route hiện tại, Vue Router gắn class **`router-link-active`**. Khi khớp đúng đích (kể cả params), nó thêm **`router-link-exact-active`** và `aria-current="page"`. Link tới route cha vẫn mang `router-link-active` khi bạn đang ở route con. Muốn tên class khác, truyền `activeClass` và `exactActiveClass`.

**Đọc từ trái sang phải**

```
<RouterLink :to="{ name: 'user', params: { id: '1' } }">Profile</RouterLink>
│            │     │                      └─ id thay cho :id trên path
│            │     └─ name đã khai báo, router tự ghép URL và tự encode
│            └─ v-bind: object JavaScript, không phải chuỗi
└─ render ra <a href="/users/1">
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/users">Users</RouterLink>
    <RouterLink :to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>
  </nav>
</template>
```

**Lớp 3b. Ví dụ thực tế** (mỗi User một link, kèm query mở tab Posts)

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'

const users = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Linus' },
]
</script>

<template>
  <ul>
    <li v-for="user in users" :key="user.id">
      <RouterLink :to="{ name: 'user-posts', params: { id: user.id }, query: { tab: 'posts' } }">
        {{ user.name }}
      </RouterLink>
    </li>
  </ul>
</template>
```

Link của Ada trỏ tới `/users/1/posts?tab=posts` nếu route `user-posts` được khai báo đúng path đó.

### 3.2. `useRouter()` và `router.push`

**Lớp 1. Cú pháp tổng quát**

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

router.push('/<path>')
router.push({
  name: '<routeName>',
  params: { <paramName>: '<paramValue>' },
  query: { <queryKey>: '<queryValue>' },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `useRouter()` | Lấy router đã `app.use`. Gọi ở đầu `<script setup>`, không gọi trong hàm con | Có | hàm composable |
| `router.push` | Thêm một mục lịch sử rồi chuyển trang | Có, nếu muốn đi tới URL mới | hàm |
| `name` | Tên route. Ưu tiên cách này: không hard-code URL, param được encode sẵn | Nên có | `string` |
| `params` | Giá trị điền vào param. Bị **bỏ qua** nếu object đã có `path` | Khi route có param | `string` hoặc `number` |
| `query` | Query string. Vẫn dùng được cùng `path` (khác `params`) | Tuỳ chọn | object |

`params` của param thường phải là `string` hoặc `number`. Kiểu khác sẽ bị đổi thành chuỗi. Với param lặp (ít dùng), tài liệu yêu cầu truyền mảng.

**Đọc từ trái sang phải**

```
router.push({ name: 'user-posts', params: { id: userId }, query: { tab: 'posts' } })
│      │      │                    │                        └─ ?tab=posts, không nằm trên path
│      │      │                    └─ điền :id, router tự encode
│      │      └─ tên route, không viết tay '/users/...'
│      └─ thêm lịch sử (Back quay lại được)
└─ instance lấy từ useRouter()
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

function openUsers() {
  router.push('/users')
}
```

**Lớp 3b. Ví dụ thực tế** (tạo Todo xong thì mở trang chi tiết)

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

async function createTodo(title: string) {
  const todo = await saveTodo(title) // { id: string, title: string }
  await router.push({ name: 'todo', params: { id: todo.id } })
}

async function saveTodo(title: string) {
  return { id: '42', title }
}
```

### 3.3. `replace` và `back`

**Lớp 1. Cú pháp tổng quát**

```ts
router.replace('/<path>')
router.replace({ name: '<routeName>', params: { <paramName>: '<paramValue>' } })
router.back()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `router.replace` | Đổi URL, ghi đè mục lịch sử hiện tại | Khi không muốn Back quay lại | hàm |
| `replace` trên `<RouterLink>` | Cùng ý nghĩa `replace`, viết trên link | Tuỳ chọn | boolean |
| `router.back()` | Lùi một bước, giống `router.go(-1)` và nút Back | Khi có nút "Quay lại" | hàm |
| `router.go(<step>)` | Nhảy nhiều bước. Số dương là tiến, số âm là lùi. Hết lịch sử thì **im lặng**, không báo lỗi | Tuỳ chọn | `number` |

**Lớp 3. Ví dụ cụ thể** (lưu User xong thì rời form; nút Back trên trang chi tiết)

```vue
<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function leaveEditor(userId: string) {
  router.replace({ name: 'user', params: { id: userId } })
}

function goBack() {
  router.back()
}
</script>

<template>
  <button type="button" @click="goBack">Back</button>
  <button type="button" @click="leaveEditor('1')">Save</button>
</template>
```

`leaveEditor` dùng `replace`: người dùng bấm Back của trình duyệt sẽ không rơi lại form vừa lưu.

## 4. Lỗi thường gặp

### Lỗi 1. Quên dấu `:` nên object bị hiểu thành chuỗi

```vue
<!-- ❌ Sai: không có dấu `:`, to là chuỗi ký tự "{ name: 'user' ... }", không phải object -->
<RouterLink to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>

<!-- ✅ Đúng: :to bind biểu thức JavaScript -->
<RouterLink :to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>
```

**Vì sao:** Không có `v-bind`, mọi thứ trong dấu ngoặc kép là chữ. Router không đọc được `name` và `params`.

### Lỗi 2. Truyền `params` cùng `path`

```ts
// ❌ Sai: params bị bỏ qua, URL dừng ở /users
router.push({ path: '/users', params: { id: '1' } })

// ✅ Đúng: dùng name, hoặc viết đủ path
router.push({ name: 'user', params: { id: '1' } })
router.push({ path: '/users/1' })
```

**Vì sao:** Tài liệu Programmatic Navigation ghi rõ: `params` không có tác dụng khi object đã có `path`. `query` thì vẫn gắn được cạnh `path`.

### Lỗi 3. Gọi `useRouter()` bên trong hàm xử lý sự kiện

```ts
// ❌ Sai: useRouter() dùng inject, phải gọi đồng bộ trong setup
function onSave() {
  const router = useRouter()
  router.push('/users')
}

// ✅ Đúng: gọi một lần ở đầu script setup, hàm con chỉ dùng biến đã lấy
const router = useRouter()

function onSave() {
  router.push('/users')
}
```

**Vì sao:** `useRouter()` đọc router qua `inject`. Vue chỉ cho `inject` trong lúc setup, không phải lúc click sau đó.

### Lỗi 4. Tự ghép param có dấu `/` hoặc khoảng trắng vào chuỗi path

```ts
const username = 'eduardo/san martin'

// ❌ Sai: dấu / bị hiểu là thêm một đoạn URL, khoảng trắng không được encode
router.push(`/users/${username}`)

// ✅ Đúng: name + params để router tự encode
router.push({ name: 'user', params: { username } })
```

**Vì sao:** Nếu bạn buộc phải viết chuỗi, mỗi đoạn động cần `encodeURIComponent`. Hàm này cũng encode dấu `/`. Cách `name` + `params` khỏi phải tự encode và tránh gõ nhầm path.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`<RouterLink>`** là thẻ `<a>` không tải lại trang. Bấm nó chính là **`router.push`**.
- Ưu tiên `:to="{ name, params, query }"` thay vì hard-code URL. **`params` bị bỏ qua nếu đã có `path`**.
- Link khớp route thì có class `router-link-active`; khớp đúng đích thì thêm `router-link-exact-active`.
- **`router.replace`** ghi đè lịch sử (hợp sau khi lưu form). **`router.back()`** lùi một bước.
- Gọi **`useRouter()` ở đầu `<script setup>`**, không gọi bên trong hàm click.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Programmatic Navigation](https://router.vuejs.org/guide/essentials/navigation.html): đối chiếu `router.push` / `replace` / `go` / `back`, bảng tương đương với `<RouterLink>`, và quy tắc `params` bị bỏ qua khi có `path` ở mục 3.
- [Vue Router: Named Routes](https://router.vuejs.org/guide/essentials/named-routes.html): đối chiếu `name` + `params` trên cả `<RouterLink>` và `router.push`, cùng lý do mỗi `name` phải duy nhất.
- [Vue Router: Composition API](https://router.vuejs.org/guide/advanced/composition-api.html): đối chiếu `useRouter()` trong `<script setup>` (thay cho `this.$router`) và composable `useLink` cho trường hợp ít dùng.

Bài tiếp theo: **17. Navigation Guards**.
````

## File: DevAtlas/src/content/frontend/frameworks/vue/meta.ts
````typescript
import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'vue',
  track: 'frontend',
  category: 'frameworks',
  title: 'Vue 3 (Router + Pinia)',
  shortTitle: 'Vue',
  description:
    'Xây dựng ứng dụng web theo Composition API, `<script setup>`, Vue Router và Pinia.',
  icon: 'Layers',
  orderLabel: 'Bước 2',
  officialDocs: [
    { label: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html' },
    { label: 'Vue Router Docs', url: 'https://router.vuejs.org/' },
    { label: 'Pinia Docs', url: 'https://pinia.vuejs.org/' },
  ],
  parts: [
    {
      id: 'vue-core',
      title: 'Part A: Vue cơ bản',
      level: 'core',
      description: 'Reactivity, template, component và TypeScript với Vue 3.',
    },
    {
      id: 'vue-router',
      title: 'Part B: Vue Router',
      level: 'core',
      description: 'Định tuyến SPA: khai báo route, route động, route lồng nhau và điều hướng.',
    },
    {
      id: 'vue-advanced',
      title: 'Part D: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
````

## File: DevAtlas/src/content/frontend/languages/javascript/meta.ts
````typescript
import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'javascript',
  track: 'frontend',
  category: 'languages',
  title: 'JavaScript',
  shortTitle: 'JavaScript',
  description:
    'Nền tảng ngôn ngữ của web hiện đại: biến, hàm, mảng, object, bất đồng bộ (async/await) và ES modules.',
  icon: 'FileCode2',
  orderLabel: 'Bước 1',
  officialDocs: [
    { label: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Cơ bản',
      level: 'core',
      description: 'Các khái niệm JavaScript dùng hằng ngày trong mọi dự án web.',
    },
    {
      id: 'advanced',
      title: 'Part B: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
````

## File: DevAtlas/src/content/frontend/libraries/axios-zod/lessons/01-intro.md
````markdown
---
title: "Axios là gì? Khác gì fetch? Cài đặt và request đầu tiên"
level: core
course: axios-zod
part: "Part A: Axios"
order: 1
goals:
  - "Hiểu Axios là gì và vì sao dự án thật hay dùng nó thay vì gọi fetch trực tiếp."
  - "Biết cài Axios và gửi được request GET đầu tiên, đọc đúng dữ liệu trả về."
  - "Phân biệt được cách xử lý lỗi của Axios và fetch."
docs:
  - label: "Axios: Getting Started"
    url: "https://axios-http.com/docs/intro"
  - label: "Axios: Response Schema"
    url: "https://axios-http.com/docs/res_schema"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Dữ liệu JSON mà server trả về nằm ở thuộc tính nào của response Axios?"
    options: ["response.body", "response.data", "response.json()", "response.result"]
    answer: 1
    explanation: "Axios tự parse JSON và đặt vào response.data. Bạn không cần gọi .json() như fetch."
  - question: "Server trả về mã 404. Điều gì xảy ra với axios.get()?"
    options: ["Trả về response bình thường, phải tự kiểm tra status", "Promise bị reject và nhảy vào catch", "Trả về undefined", "Chương trình dừng hẳn"]
    answer: 1
    explanation: "Mặc định Axios coi mã ngoài 2xx là lỗi và reject Promise. fetch thì KHÔNG, nó chỉ reject khi lỗi mạng."
  - question: "Trong axios.get<User[]>('/users'), phần <User[]> dùng để làm gì?"
    options: ["Gửi kèm dữ liệu User lên server", "Báo cho TypeScript biết response.data có kiểu User[]", "Kiểm tra dữ liệu server trả về có đúng kiểu không lúc chạy", "Đặt tên cho request"]
    answer: 1
    explanation: "Generic chỉ giúp TypeScript gợi ý và kiểm tra lúc viết code. Nó KHÔNG kiểm tra dữ liệu thật lúc chạy, đó là việc của Zod (học ở Part B)."
---

## 1. Mục tiêu bài học

- **Hiểu** Axios là gì và khi nào nên dùng.
- **Biết** cài Axios và gửi request GET đầu tiên, đọc đúng dữ liệu trả về.
- **Phân biệt** được cách xử lý lỗi của Axios và `fetch`.

## 2. Giải thích

### Axios là gì?

Khi web của bạn cần dữ liệu (danh sách người dùng, bài viết...), nó phải "hỏi" một server qua mạng. Việc hỏi này gọi là **gọi API**, hay **gửi HTTP request**. **Axios** là một thư viện JavaScript giúp bạn gửi request đó gọn hơn và an toàn hơn.

Hãy tưởng tượng bạn đi nhà hàng. Trình duyệt có sẵn công cụ gọi món là `fetch`, giống như bạn tự vào bếp nói với đầu bếp, tự kiểm tra món đúng chưa, tự bưng ra. Axios giống như một **người phục vụ**: bạn chỉ cần nói món, người đó lo phần còn lại, và báo ngay nếu bếp hết nguyên liệu.

### Vì sao không dùng thẳng fetch?

`fetch` đã có sẵn trong trình duyệt và vẫn dùng tốt. Nhưng với dự án thật, bạn sẽ phải tự viết lặp đi lặp lại những việc nhỏ: chuyển JSON, kiểm tra lỗi, đặt thời gian chờ, gắn token vào mọi request. Axios làm sẵn những việc này, nên code ngắn và ít sót lỗi hơn. Quan trọng nhất là Axios có **interceptor** (chặn request/response để xử lý chung), thứ bạn sẽ học ở các bài sau.

### So sánh nhanh

| Việc cần làm | fetch | Axios |
| --- | --- | --- |
| Lấy dữ liệu JSON | Gọi `await res.json()` thêm một bước | Có sẵn ở `response.data` |
| Mã lỗi 404, 500 | **Không** báo lỗi, phải tự kiểm tra `res.ok` | Tự báo lỗi, nhảy vào `catch` |
| Đặt thời gian chờ | Phải tự ghép `AbortSignal` | Chỉ cần `timeout: 10000` |
| Gửi object lên server | Tự `JSON.stringify` và tự đặt header | Truyền thẳng object |
| Gắn token cho mọi request | Tự viết hàm bọc | Dùng interceptor |

Lưu ý: `fetch` vẫn là lựa chọn hợp lý cho dự án rất nhỏ hoặc khi bạn muốn không thêm thư viện. Axios không "tốt hơn mọi mặt", nó chỉ tiện hơn khi dự án có nhiều lời gọi API.

### Cài đặt

```bash
npm install axios
```

Rồi import ở file cần dùng:

```ts
import axios from 'axios'
```

## 3. Cú pháp

### 3.1. Gửi request GET bằng `axios.get()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <responseName> = await axios.get<<DataType>>('<urlOrPath>', {
  <optionName>: <optionValue>,
})
const <dataName> = <responseName>.data
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User[]`. Dấu `<>` ngoài cùng là cú pháp **generic** của TypeScript, còn `<DataType>` bên trong là placeholder. Khi viết thật, bạn chỉ còn `axios.get<User[]>(...)`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<responseName>` | Tên biến chứa cả gói response | Có | tên biến |
| `await` | Chờ server trả lời rồi mới chạy dòng tiếp theo | Có (hoặc dùng `.then`) | từ khoá |
| `axios.get` | Gửi request bằng phương thức GET (lấy dữ liệu) | Có | hàm |
| `<DataType>` | Báo cho TypeScript biết `data` có hình dạng gì (*generic*) | Nên có | kiểu TS |
| `'<urlOrPath>'` | Địa chỉ cần gọi | Có | `string` |
| `<optionName>: <optionValue>` | Cấu hình thêm: `params`, `headers`, `timeout`... | Không | `object` |
| `.data` | Dữ liệu JSON server trả về, đã được parse | Có (khi muốn dùng dữ liệu) | đúng kiểu đã khai báo |

> **Ký hiệu lạ lần đầu gặp:** *generic* là cách "truyền một kiểu vào hàm", giống truyền tham số nhưng dành cho kiểu dữ liệu. Chi tiết ở course TypeScript.

**Đọc từ trái sang phải**

```
const res = await axios.get<User[]>('/users', { params: { page: 1 } })
│     │     │     │     │   │       │         └─ tuỳ chọn: params, headers, timeout...
│     │     │     │     │   │       └─ đường dẫn của API
│     │     │     │     │   └─ kiểu dữ liệu TS kỳ vọng ở res.data
│     │     │     │     └─ phương thức HTTP: GET
│     │     │     └─ thư viện Axios
│     │     └─ chờ kết quả
│     └─ tên biến chứa response
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (ngắn nhất chạy được)

```ts
import axios from 'axios'

const res = await axios.get('https://jsonplaceholder.typicode.com/users/1')
console.log(res.data) // { id: 1, name: 'Leanne Graham', ... }
```

**Lớp 3b. Ví dụ thực tế** (có kiểu, có xử lý lỗi, đúng domain User)

```ts
import axios from 'axios'

// Hình dạng của một User mà ta kỳ vọng
interface User {
  id: number
  name: string
  email: string
}

async function fetchUsers(): Promise<User[]> {
  // <User[]> báo TypeScript: res.data là mảng User
  const res = await axios.get<User[]>(
    'https://jsonplaceholder.typicode.com/users',
    { timeout: 10000 } // quá 10 giây thì báo lỗi
  )
  return res.data
}

try {
  const users = await fetchUsers()
  console.log(`Loaded ${users.length} users`)
} catch (error) {
  console.error('Failed to load users', error)
}
```

### 3.2. Cấu trúc đối tượng response

Mỗi lần gọi thành công, Axios trả về một object `response`. Bạn chủ yếu dùng 3 thuộc tính.

**Lớp 1. Cú pháp tổng quát**

```ts
const { data, status, headers } = await axios.get<<DataType>>('<urlOrPath>')
```

**Lớp 2. Giải phẫu**

| Thuộc tính | Ý nghĩa | Dùng khi nào | Kiểu |
| --- | --- | --- | --- |
| `data` | Nội dung server trả về (đã parse JSON) | Gần như luôn luôn | theo generic |
| `status` | Mã trạng thái HTTP (200, 201, 204...) | Khi cần phân biệt kết quả | `number` |
| `headers` | Các header server trả về | Hiếm, khi cần đọc thông tin phụ | `object` |

> **Cú pháp lạ:** `const { data, status } = ...` gọi là *destructuring*: lấy riêng từng thuộc tính của object ra thành biến.

**Lớp 3. Ví dụ cụ thể**

```ts
const { data, status } = await axios.get<User>(
  'https://jsonplaceholder.typicode.com/users/1'
)
console.log(status)    // 200
console.log(data.name) // 'Leanne Graham'
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.data`

```ts
// ❌ Sai: res là cả object response, không phải danh sách user
const res = await axios.get<User[]>('/users')
console.log(res.length) // undefined

// ✅ Đúng: dữ liệu nằm trong res.data
console.log(res.data.length)
```

**Vì sao:** Axios trả về cả "gói hàng" (data, status, headers). Món bạn cần nằm trong `data`.

### Lỗi 2. Quên `await`

```ts
// ❌ Sai: res là một Promise, chưa phải kết quả
const res = axios.get<User[]>('/users')
console.log(res.data) // undefined

// ✅ Đúng
const res = await axios.get<User[]>('/users')
console.log(res.data)
```

**Vì sao:** Gọi API mất thời gian. Không `await` thì code chạy tiếp trước khi có kết quả.

### Lỗi 3. Không bắt lỗi (`try/catch`)

```ts
// ❌ Sai: server lỗi 500 hoặc mất mạng sẽ làm chương trình văng lỗi chưa xử lý
const res = await axios.get<User[]>('/users')

// ✅ Đúng
try {
  const res = await axios.get<User[]>('/users')
  console.log(res.data)
} catch (error) {
  console.error('Request failed', error)
}
```

**Vì sao:** Axios báo lỗi cho mọi mã ngoài 2xx và cả lỗi mạng. Nếu không bắt, người dùng chỉ thấy màn hình trắng.

### Lỗi 4. Tưởng `<User[]>` đã kiểm tra dữ liệu thật

```ts
// ❌ Hiểu nhầm: "Có <User[]> rồi nên dữ liệu chắc chắn đúng kiểu"
const res = await axios.get<User[]>('/users')

// ✅ Thực tế: server có thể trả sai format, TypeScript không biết.
// Muốn chắc chắn thì validate bằng Zod (Part B và C).
```

**Vì sao:** Kiểu TypeScript biến mất khi chạy chương trình. Nó chỉ giúp lúc viết code.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Axios là thư viện gọi API, tiện hơn `fetch` ở: tự parse JSON, tự báo lỗi mã ngoài 2xx, có `timeout` và interceptor.
- Cài bằng `npm install axios`, import `axios from 'axios'`.
- Gửi GET bằng `await axios.get<Type>(url, options)`, dữ liệu nằm ở `response.data`.
- Luôn dùng `await` và bọc trong `try/catch`.
- `<Type>` chỉ giúp TypeScript lúc viết code, không kiểm tra dữ liệu thật (Zod sẽ làm việc này).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Getting Started](https://axios-http.com/docs/intro): đối chiếu phần "Axios là gì", cài đặt và request GET đầu tiên.
- [Axios: Response Schema](https://axios-http.com/docs/res_schema): đối chiếu mục 3.2 về `data`, `status`, `headers`.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu phần Axios báo lỗi với mã ngoài 2xx và mục "Lỗi thường gặp".

Bài tiếp theo: **02. Các phương thức HTTP (GET, POST, PUT, PATCH, DELETE)**. Nâng cao (tuỳ chọn): adapter và transform tự viết, xem Part D.
````

## File: DevAtlas/src/content/frontend/libraries/axios-zod/meta.ts
````typescript
import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'axios-zod',
  track: 'frontend',
  category: 'libraries',
  title: 'Axios + Zod',
  shortTitle: 'Axios + Zod',
  description: 'Gọi API an toàn với Axios và kiểm tra dữ liệu runtime với Zod + TypeScript strict.',
  icon: 'ShieldCheck',
  orderLabel: 'Bước 3',
  officialDocs: [
    { label: 'Axios Docs', url: 'https://axios-http.com/docs/intro' },
    { label: 'Zod Docs', url: 'https://zod.dev/' },
  ],
  parts: [
    {
      id: 'axios',
      title: 'Part A: Axios',
      level: 'core',
      description: 'Cài đặt, gửi HTTP request, cấu hình instance và xử lý lỗi.',
    },
    {
      id: 'advanced',
      title: 'Part D: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
````

## File: DevAtlas/src/content/tracks.ts
````typescript
import type { TrackMeta } from '@/types/content'

/**
 * Danh sách Track → Category → Course của toàn bộ nền tảng.
 * - Thêm course mới: tạo thư mục src/content/<track>/<category>/<course>/meta.ts
 *   và thêm slug vào mảng `courses` của category tương ứng.
 * - Category có `courses: []` sẽ tự động ẩn trên giao diện.
 */
export const tracks: TrackMeta[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    description:
      'Lộ trình xây dựng giao diện web hiện đại: từ ngôn ngữ nền tảng (JS/TS), framework (Vue) đến thư viện làm việc thực tế (Tailwind, Axios + Zod).',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Thứ bạn VIẾT BẰNG — nền tảng cú pháp, kiểu dữ liệu và tư duy logic.',
        courses: ['javascript'],
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Thứ DỰNG ỨNG DỤNG TRÊN — định tuyến, quản lý state và cấu trúc dự án.',
        courses: ['vue'],
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'Thứ BẠN GỌI KHI CẦN — styling, HTTP client, kiểm tra dữ liệu runtime.',
        courses: ['axios-zod'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    description: 'Lộ trình Backend sẽ được bổ sung sau. Toàn bộ khung không cần sửa code.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Ngôn ngữ phía server.',
        courses: [],
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Framework xây dựng API và dịch vụ backend.',
        courses: [],
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'ORM, validation và công cụ backend.',
        courses: [],
      },
    ],
  },
]

export const recommendedPath = [
  {
    step: 1,
    category: 'languages' as const,
    label: 'Học trước',
    title: 'Programming Languages',
    coursesText: 'JavaScript → TypeScript',
  },
  {
    step: 2,
    category: 'frameworks' as const,
    label: 'Học tiếp',
    title: 'Frameworks',
    coursesText: 'Vue (+ Router + Pinia)',
  },
  {
    step: 3,
    category: 'libraries' as const,
    label: 'Học sau',
    title: 'Libraries & Tools',
    coursesText: 'Tailwind CSS → Axios + Zod',
  },
]
````

## File: DevAtlas/src/lib/frontmatter.ts
````typescript
import type { DocLink, LessonFrontmatter, LessonLevel, QuizItem } from '@/types/content'

type Scalar = string | number | boolean
type YamlValue = Scalar | string[] | Record<string, Scalar | string[]>[]

function unquote(raw: string): string {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    const inner = trimmed.slice(1, -1)
    return trimmed.startsWith('"')
      ? inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\')
      : inner.replace(/\\'/g, "'")
  }
  return trimmed
}

function parseInlineArray(raw: string): string[] {
  const inner = raw.trim().slice(1, -1).trim()
  if (!inner) return []

  const items: string[] = []
  let current = ''
  let quote: '"' | "'" | null = null
  let escaped = false

  for (const ch of inner) {
    if (escaped) {
      current += ch
      escaped = false
      continue
    }
    if (ch === '\\' && quote === '"') {
      escaped = true
      current += ch
      continue
    }
    if ((ch === '"' || ch === "'") && !quote) {
      quote = ch
      current += ch
      continue
    }
    if (ch === quote) {
      quote = null
      current += ch
      continue
    }
    if (ch === ',' && !quote) {
      items.push(unquote(current))
      current = ''
      continue
    }
    current += ch
  }

  if (current.trim().length > 0) {
    items.push(unquote(current))
  }
  return items
}

function parseScalar(raw: string): Scalar {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return unquote(trimmed)
  }
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  return trimmed
}

function parseKeyValue(line: string): { key: string; value: string } | null {
  const colonIdx = line.indexOf(':')
  if (colonIdx === -1) return null
  const key = line.slice(0, colonIdx).trim()
  if (!/^[a-zA-Z0-9_-]+$/.test(key)) return null
  const value = line.slice(colonIdx + 1).trim()
  return { key, value }
}

function parseFrontmatterYaml(yaml: string): Record<string, YamlValue> {
  const lines = yaml.split('\n')
  const result: Record<string, YamlValue> = {}

  let i = 0
  while (i < lines.length) {
    const rawLine = lines[i] ?? ''
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      i += 1
      continue
    }

    const kv = parseKeyValue(rawLine)
    if (!kv) {
      i += 1
      continue
    }

    if (kv.value !== '') {
      if (kv.value.startsWith('[') && kv.value.endsWith(']')) {
        result[kv.key] = parseInlineArray(kv.value)
      } else {
        result[kv.key] = parseScalar(kv.value)
      }
      i += 1
      continue
    }

    // Block list belonging to kv.key
    i += 1
    const blockLines: string[] = []
    while (i < lines.length) {
      const next = lines[i] ?? ''
      if (!next.trim() || next.trim().startsWith('#')) {
        i += 1
        continue
      }
      const indent = next.length - next.trimStart().length
      if (indent === 0 && !next.trimStart().startsWith('-')) {
        break
      }
      blockLines.push(next)
      i += 1
    }

    if (blockLines.length === 0) {
      result[kv.key] = []
      continue
    }

    const firstTrimmed = (blockLines[0] ?? '').trim()
    const afterDash = firstTrimmed.startsWith('-') ? firstTrimmed.slice(1).trim() : ''
    const isObjectList = parseKeyValue(afterDash) !== null

    if (!isObjectList) {
      result[kv.key] = blockLines
        .map((line) => line.trim())
        .filter((line) => line.startsWith('-'))
        .map((line) => unquote(line.slice(1).trim()))
    } else {
      const objects: Record<string, Scalar | string[]>[] = []
      let currentObj: Record<string, Scalar | string[]> | null = null

      for (const line of blockLines) {
        const lineTrimmed = line.trim()
        if (lineTrimmed.startsWith('- ')) {
          currentObj = {}
          objects.push(currentObj)
          const itemKv = parseKeyValue(lineTrimmed.slice(2))
          if (itemKv) {
            currentObj[itemKv.key] =
              itemKv.value.startsWith('[') && itemKv.value.endsWith(']')
                ? parseInlineArray(itemKv.value)
                : parseScalar(itemKv.value)
          }
        } else if (currentObj) {
          const itemKv = parseKeyValue(lineTrimmed)
          if (itemKv) {
            currentObj[itemKv.key] =
              itemKv.value.startsWith('[') && itemKv.value.endsWith(']')
                ? parseInlineArray(itemKv.value)
                : parseScalar(itemKv.value)
          }
        }
      }

      result[kv.key] = objects
    }
  }

  return result
}

function asString(value: YamlValue | undefined, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: YamlValue | undefined, fallback = 0): number {
  return typeof value === 'number' ? value : fallback
}

function asLevel(value: YamlValue | undefined): LessonLevel {
  return value === 'advanced' ? 'advanced' : 'core'
}

function asStringArray(value: YamlValue | undefined): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === 'string')
}

function asDocs(value: YamlValue | undefined): DocLink[] {
  if (!Array.isArray(value)) return []
  const docs: DocLink[] = []
  for (const item of value) {
    if (typeof item === 'object' && item !== null) {
      const label = typeof item.label === 'string' ? item.label : ''
      const url = typeof item.url === 'string' ? item.url : ''
      if (label && url) docs.push({ label, url })
    }
  }
  return docs
}

function asQuiz(value: YamlValue | undefined): QuizItem[] {
  if (!Array.isArray(value)) return []
  const items: QuizItem[] = []
  for (const item of value) {
    if (typeof item === 'object' && item !== null) {
      const question = typeof item.question === 'string' ? item.question : ''
      const options = Array.isArray(item.options)
        ? item.options.filter((o): o is string => typeof o === 'string')
        : []
      const answer = typeof item.answer === 'number' ? item.answer : 0
      const explanation = typeof item.explanation === 'string' ? item.explanation : ''
      if (question && options.length > 0) {
        items.push({ question, options, answer, explanation })
      }
    }
  }
  return items
}

/**
 * Tách và parse YAML frontmatter ở đầu file Markdown (hỗ trợ cả CRLF và LF).
 * Không dùng thư viện ngoài để tuân thủ danh sách thư viện cho phép trong AGENT.md.
 */
export function parseFrontmatter(raw: string): {
  frontmatter: LessonFrontmatter
  body: string
} {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  if (!match) {
    return {
      frontmatter: {
        title: '',
        level: 'core',
        course: '',
        part: '',
        order: 0,
        goals: [],
        docs: [],
        quiz: [],
      },
      body: normalized,
    }
  }

  const data = parseFrontmatterYaml(match[1] ?? '')
  const body = match[2] ?? ''

  return {
    frontmatter: {
      title: asString(data.title),
      level: asLevel(data.level),
      course: asString(data.course),
      part: asString(data.part),
      order: asNumber(data.order),
      goals: asStringArray(data.goals),
      docs: asDocs(data.docs),
      quiz: asQuiz(data.quiz),
    },
    body,
  }
}
````

## File: DevAtlas/src/lib/icons.ts
````typescript
import type { Component } from 'vue'
import {
  BookOpen,
  Code2,
  FileCode2,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from '@lucide/vue'

const iconMap: Record<string, Component> = {
  FileCode2,
  Layers,
  ShieldCheck,
  Code2,
  BookOpen,
  Terminal,
  Wrench,
}

export function resolveCourseIcon(name: string): Component {
  return iconMap[name] ?? BookOpen
}
````

## File: DevAtlas/src/lib/markdown.ts
````typescript
import MarkdownIt from 'markdown-it'
import type { Token } from 'markdown-it'
import { parseFrontmatter } from '@/lib/frontmatter'
import { createUniqueSlugger } from '@/lib/slugify'
import type { BreakdownRow, LessonBlock, LoadedLesson, TocItem } from '@/types/content'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false,
})

// Mở link ngoài ở tab mới an toàn
const defaultLinkOpen =
  md.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  if (token) {
    const href = String(token.attrGet('href') ?? '')
    if (/^https?:\/\//i.test(href)) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
    }
  }
  return defaultLinkOpen(tokens, idx, options, env, self)
}

function renderTokens(tokens: Token[]): string {
  return md.renderer.render(tokens, md.options, {})
}

function stripPlainText(tokens: Token[]): string {
  let out = ''
  for (const t of tokens) {
    if (t.type === 'text' || t.type === 'code_inline') {
      out += t.content
    } else if (t.children) {
      out += stripPlainText(t.children)
    }
  }
  return out.trim()
}

function isLayer1Label(text: string): boolean {
  const normalized = text.toLowerCase()
  return (
    (normalized.includes('lớp 1') || normalized.startsWith('1.')) &&
    normalized.includes('cú pháp tổng quát')
  )
}

function isDiagramLabel(text: string): boolean {
  return text.toLowerCase().includes('đọc từ trái sang phải')
}

function isBreakdownTable(headers: string[]): boolean {
  if (headers.length < 3) return false
  const h0 = (headers[0] ?? '').toLowerCase()
  const h1 = (headers[1] ?? '').toLowerCase()
  const isPart = h0.includes('phần') || h0.includes('thuộc tính') || h0.includes('tham số')
  const isMeaning = h1.includes('ý nghĩa')
  return isPart && isMeaning
}

function detectCalloutVariant(text: string): 'info' | 'warning' | 'error' | 'success' {
  const lower = text.toLowerCase()
  if (lower.includes('cảnh báo') || lower.includes('lưu ý quan trọng') || lower.includes('chú ý')) {
    return 'warning'
  }
  if (lower.includes('sai') || lower.includes('lỗi') || lower.includes('không được')) {
    return 'error'
  }
  if (lower.includes('mẹo') || lower.includes('tốt nhất')) {
    return 'success'
  }
  return 'info'
}

function parseTableTokens(tokens: Token[], startIdx: number): {
  headers: string[]
  rows: string[][]
  headerHtml: string[]
  rowHtml: string[][]
  endIdx: number
} {
  const headers: string[] = []
  const headerHtml: string[] = []
  const rows: string[][] = []
  const rowHtml: string[][] = []

  let i = startIdx + 1
  let inHead = false
  let currentRow: string[] = []
  let currentRowHtml: string[] = []

  while (i < tokens.length) {
    const token = tokens[i]
    if (!token) break

    if (token.type === 'table_close') {
      break
    }
    if (token.type === 'thead_open') {
      inHead = true
    } else if (token.type === 'thead_close') {
      inHead = false
    } else if (token.type === 'tr_open') {
      currentRow = []
      currentRowHtml = []
    } else if (token.type === 'tr_close') {
      if (!inHead && currentRow.length > 0) {
        rows.push(currentRow)
        rowHtml.push(currentRowHtml)
      }
    } else if (token.type === 'th_open' || token.type === 'td_open') {
      const inlineToken = tokens[i + 1]
      const plain = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      const html = inlineToken?.type === 'inline' ? renderTokens([inlineToken]) : ''
      if (inHead) {
        headers.push(plain)
        headerHtml.push(html)
      } else {
        currentRow.push(plain)
        currentRowHtml.push(html)
      }
      i += 2 // skip inline + close
    }

    i += 1
  }

  return { headers, rows, headerHtml, rowHtml, endIdx: i }
}

function looksLikeTreeDiagram(code: string): boolean {
  return /[│└├┌─]/.test(code)
}

export function parseLessonMarkdown(rawMarkdown: string): LoadedLesson {
  const { frontmatter, body } = parseFrontmatter(rawMarkdown)
  const tokens = md.parse(body, {})
  const slugger = createUniqueSlugger()

  const blocks: LessonBlock[] = []
  const toc: TocItem[] = []
  let htmlBuffer: Token[] = []

  let pendingLayer1 = false
  let pendingDiagram = false
  let inQuizSection = false
  let quizSlotInserted = false

  function flushHtml() {
    if (htmlBuffer.length === 0) return
    const html = renderTokens(htmlBuffer).trim()
    if (html) {
      blocks.push({ type: 'html', html })
    }
    htmlBuffer = []
  }

  let i = 0
  while (i < tokens.length) {
    const token = tokens[i]
    if (!token) {
      i += 1
      continue
    }

    // Headings h2 / h3 → extract TOC & anchor id
    if (token.type === 'heading_open' && (token.tag === 'h2' || token.tag === 'h3')) {
      flushHtml()
      const level = token.tag === 'h2' ? 2 : 3
      const inlineToken = tokens[i + 1]
      const text = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      const html = inlineToken?.type === 'inline' ? renderTokens([inlineToken]) : ''
      const id = slugger(text)

      // Check if we're entering/exiting the Quiz section
      if (level === 2) {
        if (inQuizSection && !quizSlotInserted && frontmatter.quiz.length > 0) {
          blocks.push({ type: 'quiz-slot' })
          quizSlotInserted = true
        }
        inQuizSection = /\bquiz\b/i.test(text)
      }

      blocks.push({ type: 'heading', level, id, text, html })
      toc.push({ id, label: text, level })

      pendingLayer1 = false
      pendingDiagram = false

      i += 3 // skip inline + heading_close
      continue
    }

    // Replace boilerplate paragraph inside Quiz section with interactive Quiz component
    if (inQuizSection && token.type === 'paragraph_open') {
      const inlineToken = tokens[i + 1]
      const text = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      if (frontmatter.quiz.length > 0 && /frontmatter|giao diện tự hiển thị/i.test(text)) {
        flushHtml()
        if (!quizSlotInserted) {
          blocks.push({ type: 'quiz-slot' })
          quizSlotInserted = true
        }
        i += 3 // skip inline + paragraph_close
        continue
      }
    }

    // Track labels right before code blocks (Lớp 1 / Đọc từ trái sang phải)
    if (token.type === 'paragraph_open') {
      const inlineToken = tokens[i + 1]
      if (inlineToken?.type === 'inline') {
        const text = stripPlainText([inlineToken])
        if (isLayer1Label(text)) {
          pendingLayer1 = true
          pendingDiagram = false
        } else if (isDiagramLabel(text)) {
          pendingDiagram = true
          pendingLayer1 = false
        }
      }
    }

    // Fenced code blocks → CodeBlock component
    if (token.type === 'fence') {
      flushHtml()
      const lang = (token.info ?? '').trim().split(/\s+/)[0] ?? ''
      const isDiagram = pendingDiagram || (!lang && looksLikeTreeDiagram(token.content))
      const highlightPlaceholders = pendingLayer1 && !isDiagram

      blocks.push({
        type: 'code',
        code: token.content.replace(/\n$/, ''),
        lang: isDiagram ? 'text' : lang || 'text',
        highlightPlaceholders,
        isDiagram,
      })

      pendingLayer1 = false
      pendingDiagram = false
      i += 1
      continue
    }

    // Blockquotes → Stripe-style Callout
    if (token.type === 'blockquote_open') {
      flushHtml()
      const inner: Token[] = []
      i += 1
      let depth = 1
      while (i < tokens.length && depth > 0) {
        const innerToken = tokens[i]
        if (!innerToken) break
        if (innerToken.type === 'blockquote_open') depth += 1
        if (innerToken.type === 'blockquote_close') {
          depth -= 1
          if (depth === 0) break
        }
        inner.push(innerToken)
        i += 1
      }
      const plain = inner
        .filter((t) => t.type === 'inline')
        .map((t) => stripPlainText([t]))
        .join(' ')
      const variant = detectCalloutVariant(plain)
      blocks.push({
        type: 'callout',
        variant,
        html: renderTokens(inner),
      })
      i += 1 // past blockquote_close
      continue
    }

    // Tables → SyntaxBreakdown (for Layer 2 anatomy tables) or styled Table
    if (token.type === 'table_open') {
      flushHtml()
      const parsed = parseTableTokens(tokens, i)
      if (isBreakdownTable(parsed.headers)) {
        const breakdownRows: BreakdownRow[] = parsed.rowHtml.map((row) => ({
          part: row[0] ?? '',
          meaning: row[1] ?? '',
          required: row[2] ?? '',
          type: row[3] ?? '',
        }))
        blocks.push({
          type: 'breakdown',
          headers: parsed.headers,
          rows: breakdownRows,
          rawRows: parsed.rows,
        })
      } else {
        blocks.push({
          type: 'table',
          headers: parsed.headerHtml,
          rows: parsed.rowHtml,
        })
      }
      i = parsed.endIdx + 1
      continue
    }

    htmlBuffer.push(token)
    i += 1
  }

  flushHtml()

  // Fallback: if frontmatter has quiz items but no Quiz heading slot was placed
  if (!quizSlotInserted && frontmatter.quiz.length > 0) {
    blocks.push({ type: 'quiz-slot' })
  }

  return {
    frontmatter,
    blocks,
    toc,
    rawMarkdown,
  }
}
````

## File: DevAtlas/src/lib/shiki.ts
````typescript
import type { HighlighterCore } from 'shiki/core'

const LANG_ALIASES: Record<string, string> = {
  typescript: 'ts',
  javascript: 'js',
  shell: 'bash',
  sh: 'bash',
  zsh: 'bash',
}

let highlighterPromise: Promise<HighlighterCore> | null = null

async function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
        import('shiki/core'),
        import('shiki/engine/javascript'),
      ])

      return createHighlighterCore({
        themes: [import('@shikijs/themes/github-dark-default')],
        langs: [
          import('@shikijs/langs/typescript'),
          import('@shikijs/langs/tsx'),
          import('@shikijs/langs/javascript'),
          import('@shikijs/langs/jsx'),
          import('@shikijs/langs/vue'),
          import('@shikijs/langs/html'),
          import('@shikijs/langs/css'),
          import('@shikijs/langs/json'),
          import('@shikijs/langs/bash'),
        ],
        engine: createJavaScriptRegexEngine(),
      })
    })()
  }
  return highlighterPromise
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Thay thế tạm các placeholder `<placeholderName>` bằng sentinel an toàn trước khi
 * đưa vào Shiki (để kể cả `axios.get<<DataType>>` cũng được highlight đúng cú pháp TS),
 * sau đó gắn lại `<span class="code-placeholder">&lt;placeholderName&gt;</span>`.
 */
function preparePlaceholders(code: string): {
  transformed: string
  placeholders: string[]
} {
  const placeholders: string[] = []
  const transformed = code.replace(/<([a-zA-Z][a-zA-Z0-9]*)>/g, (_match, name: string) => {
    const token = `__DEVATLAS_PH_${placeholders.length}__`
    placeholders.push(`<${name}>`)
    return token
  })
  return { transformed, placeholders }
}

function restorePlaceholders(html: string, placeholders: string[]): string {
  let out = html
  placeholders.forEach((raw, idx) => {
    const token = `__DEVATLAS_PH_${idx}__`
    out = out.replaceAll(
      token,
      `<span class="code-placeholder">${escapeHtml(raw)}</span>`,
    )
  })
  return out
}

export function normalizeLang(lang: string): string {
  const clean = lang.trim().toLowerCase()
  if (!clean) return 'text'
  return LANG_ALIASES[clean] ?? clean
}

export function getLangLabel(lang: string, isDiagram?: boolean): string {
  if (isDiagram) return 'Sơ đồ'
  const clean = lang.trim().toLowerCase()
  const labels: Record<string, string> = {
    ts: 'TypeScript',
    typescript: 'TypeScript',
    tsx: 'TSX',
    js: 'JavaScript',
    javascript: 'JavaScript',
    jsx: 'JSX',
    vue: 'Vue',
    html: 'HTML',
    css: 'CSS',
    json: 'JSON',
    bash: 'Terminal',
    sh: 'Terminal',
    shell: 'Terminal',
    text: 'Text',
    plaintext: 'Text',
  }
  return labels[clean] ?? (clean ? clean.toUpperCase() : 'Code')
}

export async function highlightCode(
  code: string,
  lang: string,
  options?: { highlightPlaceholders?: boolean },
): Promise<string> {
  const trimmed = code.replace(/\n$/, '')
  const normalized = normalizeLang(lang)

  if (normalized === 'text' || normalized === 'plaintext') {
    const escaped = escapeHtml(trimmed)
    return `<pre class="shiki"><code>${escaped}</code></pre>`
  }

  const highlighter = await getHighlighter()
  const loaded = highlighter.getLoadedLanguages()
  const targetLang = loaded.includes(normalized) ? normalized : 'text'

  if (options?.highlightPlaceholders && targetLang !== 'text') {
    const { transformed, placeholders } = preparePlaceholders(trimmed)
    if (placeholders.length > 0) {
      const html = highlighter.codeToHtml(transformed, {
        lang: targetLang,
        theme: 'github-dark-default',
      })
      return restorePlaceholders(html, placeholders)
    }
  }

  return highlighter.codeToHtml(trimmed, {
    lang: targetLang,
    theme: 'github-dark-default',
  })
}
````

## File: DevAtlas/src/lib/slugify.ts
````typescript
/**
 * Chuyển tiêu đề tiếng Việt sang id/anchor thân thiện URL.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function createUniqueSlugger() {
  const seen = new Map<string, number>()

  return (text: string): string => {
    const base = slugify(text) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    return count === 0 ? base : `${base}-${count + 1}`
  }
}
````

## File: DevAtlas/src/router/index.ts
````typescript
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/cheatsheet',
      name: 'cheatsheet',
      component: () => import('@/views/Cheatsheet.vue'),
    },
    {
      path: '/playground',
      name: 'playground',
      component: () => import('@/views/Playground.vue'),
    },
    {
      path: '/:track',
      name: 'track-home',
      component: () => import('@/views/TrackHome.vue'),
    },
    {
      path: '/:track/:category/:course',
      name: 'course-home',
      component: () => import('@/views/CourseHome.vue'),
    },
    {
      path: '/:track/:category/:course/:lesson',
      name: 'lesson',
      component: () => import('@/views/Lesson.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
````

## File: DevAtlas/src/styles/tokens.css
````css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

/* ==========================================================================
   DevAtlas Design Tokens (SINGLE SOURCE OF TRUTH)
   Ref: Stripe Docs + Vercel (Geist) + Scalar — AGENT.md mục 3
   ========================================================================== */

:root {
  /* Core surfaces & text (Light) */
  --bg: #FFFFFF;
  --bg-subtle: #FAFAFA;
  --border-hairline: #EAEAEA;
  --fg: #0A0A0A;
  --fg-muted: #666666;

  /* Single Accent (Indigo) */
  --accent-brand: #4F46E5;
  --accent-brand-fg: #FFFFFF;
  --accent-brand-soft: #EEF2FF;

  /* Callout semantic colors */
  --info: #2563EB;
  --info-bg: #EFF6FF;
  --warning: #D97706;
  --warning-bg: #FFFBEB;
  --error: #DC2626;
  --error-bg: #FEF2F2;
  --success: #16A34A;
  --success-bg: #F0FDF4;

  /* Code block (soft dark in both themes) */
  --code-bg: #0F0F10;
  --code-header-bg: #161618;
  --code-border: #262626;
  --code-fg: #EDEDED;
  --code-placeholder: #A5B4FC;

  /* Typography */
  --font-sans: "Geist Variable", "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Layout dimensions */
  --navbar-height: 56px;
  --sidebar-width: 260px;
  --toc-width: 200px;
  --content-max-width: 720px;

  /* Border radius */
  --radius: 8px;
  --radius-control: 6px;

  /* Motion */
  --transition-fast: 150ms ease;

  /* Floating shadow only (modals, dropdowns) */
  --shadow-float: 0 8px 30px rgba(0, 0, 0, 0.08);

  /* shadcn-vue semantic mapping */
  --background: var(--bg);
  --foreground: var(--fg);
  --card: var(--bg);
  --card-foreground: var(--fg);
  --popover: var(--bg);
  --popover-foreground: var(--fg);
  --primary: var(--accent-brand);
  --primary-foreground: var(--accent-brand-fg);
  --secondary: var(--bg-subtle);
  --secondary-foreground: var(--fg);
  --muted: var(--bg-subtle);
  --muted-foreground: var(--fg-muted);
  --accent: var(--bg-subtle);
  --accent-foreground: var(--fg);
  --destructive: var(--error);
  --destructive-foreground: #FFFFFF;
  --border: var(--border-hairline);
  --input: var(--border-hairline);
  --ring: var(--accent-brand);
}

.dark {
  /* Core surfaces & text (Dark) */
  --bg: #0A0A0A;
  --bg-subtle: #111111;
  --border-hairline: #262626;
  --fg: #EDEDED;
  --fg-muted: #A1A1A1;

  /* Single Accent (Indigo) */
  --accent-brand: #818CF8;
  --accent-brand-fg: #0A0A0A;
  --accent-brand-soft: rgba(129, 140, 248, 0.12);

  /* Callout semantic colors */
  --info: #60A5FA;
  --info-bg: rgba(37, 99, 235, 0.12);
  --warning: #FBBF24;
  --warning-bg: rgba(217, 119, 6, 0.12);
  --error: #F87171;
  --error-bg: rgba(220, 38, 38, 0.12);
  --success: #4ADE80;
  --success-bg: rgba(22, 163, 74, 0.12);

  /* Code block */
  --code-bg: #0F0F10;
  --code-header-bg: #161618;
  --code-border: #262626;
  --code-fg: #EDEDED;
  --code-placeholder: #A5B4FC;

  /* Floating shadow */
  --shadow-float: 0 12px 32px rgba(0, 0, 0, 0.48);

  /* shadcn-vue semantic mapping */
  --background: var(--bg);
  --foreground: var(--fg);
  --card: var(--bg-subtle);
  --card-foreground: var(--fg);
  --popover: var(--bg-subtle);
  --popover-foreground: var(--fg);
  --primary: var(--accent-brand);
  --primary-foreground: var(--accent-brand-fg);
  --secondary: #171717;
  --secondary-foreground: var(--fg);
  --muted: #171717;
  --muted-foreground: var(--fg-muted);
  --accent: #1A1A1A;
  --accent-foreground: var(--fg);
  --destructive: #DC2626;
  --destructive-foreground: #EDEDED;
  --border: var(--border-hairline);
  --input: var(--border-hairline);
  --ring: var(--accent-brand);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  /* Project specific colors */
  --color-surface: var(--bg-subtle);
  --color-brand: var(--accent-brand);
  --color-brand-soft: var(--accent-brand-soft);
  --color-info: var(--info);
  --color-info-bg: var(--info-bg);
  --color-warning: var(--warning);
  --color-warning-bg: var(--warning-bg);
  --color-error: var(--error);
  --color-error-bg: var(--error-bg);
  --color-success: var(--success);
  --color-success-bg: var(--success-bg);
  --color-code: var(--code-bg);
  --color-code-header: var(--code-header-bg);
  --color-code-border: var(--code-border);
  --color-code-fg: var(--code-fg);
  --color-code-placeholder: var(--code-placeholder);

  /* Fonts */
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);

  /* Radii */
  --radius-sm: 4px;
  --radius-md: var(--radius-control);
  --radius-lg: var(--radius);
  --radius-xl: 12px;

  /* Shadows (minimal — floating overlays only) */
  --shadow-float: var(--shadow-float);
}

@layer base {
  * {
    border-color: var(--border);
  }

  html {
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 1.7;
    background-color: var(--bg);
    color: var(--fg);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    scroll-padding-top: calc(var(--navbar-height) + 24px);
  }

  body {
    margin: 0;
    background-color: var(--bg);
    color: var(--fg);
    font-size: 1rem;
    line-height: 1.7;
    min-height: 100vh;
  }

  h1 {
    font-size: 2.25rem; /* 36px */
    line-height: 1.2;
    letter-spacing: -0.025em;
    font-weight: 700;
  }

  h2 {
    font-size: 1.625rem; /* 26px */
    line-height: 1.3;
    letter-spacing: -0.02em;
    font-weight: 600;
  }

  h3 {
    font-size: 1.25rem; /* 20px */
    line-height: 1.35;
    letter-spacing: -0.015em;
    font-weight: 600;
  }

  code,
  kbd,
  pre {
    font-family: var(--font-mono);
  }

  /* Clear accessible focus ring */
  :focus-visible {
    outline: 2px solid var(--accent-brand);
    outline-offset: 2px;
    border-radius: 4px;
  }
}

/* Smooth reduced motion respect */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ==========================================================================
   Lesson Prose & Shiki Code Block Styling (single source of truth)
   ========================================================================== */

.lesson-prose p {
  margin-top: 0;
  margin-bottom: 1rem;
  color: var(--fg);
  line-height: 1.7;
}

.lesson-prose p:last-child {
  margin-bottom: 0;
}

.lesson-prose ul,
.lesson-prose ol {
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  padding-left: 1.375rem;
  color: var(--fg);
}

.lesson-prose ul {
  list-style-type: disc;
}

.lesson-prose ol {
  list-style-type: decimal;
}

.lesson-prose li {
  margin-bottom: 0.45rem;
  line-height: 1.65;
}

.lesson-prose li > ul,
.lesson-prose li > ol {
  margin-top: 0.35rem;
  margin-bottom: 0.35rem;
}

.lesson-prose strong {
  font-weight: 600;
  color: var(--fg);
}

.lesson-prose em {
  font-style: italic;
}

.lesson-prose a {
  color: var(--accent-brand);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--accent-brand) 40%, transparent);
  text-underline-offset: 3px;
  transition: text-decoration-color var(--transition-fast);
}

.lesson-prose a:hover {
  text-decoration-color: var(--accent-brand);
}

.lesson-prose code {
  font-family: var(--font-mono);
  font-size: 0.875em;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  border-radius: 4px;
  padding: 0.1em 0.35em;
  color: var(--fg);
}

.lesson-callout p {
  margin-bottom: 0.5rem;
  font-size: 0.9375rem;
  line-height: 1.65;
}

.lesson-callout p:last-child {
  margin-bottom: 0;
}

.lesson-callout code {
  font-family: var(--font-mono);
  font-size: 0.85em;
  background-color: color-mix(in srgb, var(--fg) 6%, transparent);
  border-radius: 4px;
  padding: 0.1em 0.3em;
}

/* Shiki code blocks (always soft dark #0F0F10 in both themes) */
.code-block-body pre,
.code-block-body pre.shiki {
  margin: 0 !important;
  padding: 1rem !important;
  background-color: transparent !important;
  font-family: var(--font-mono);
  font-size: 0.84rem;
  line-height: 1.65;
  overflow-x: auto;
  color: var(--code-fg);
}

.code-block-body pre code {
  background: transparent;
  border: 0;
  padding: 0;
  font-size: inherit;
  font-family: var(--font-mono);
  white-space: pre;
}

/* Layer 1 placeholder <...> highlight */
.code-block-body .code-placeholder {
  color: var(--code-placeholder);
  background-color: rgba(129, 140, 248, 0.16);
  border: 1px solid rgba(129, 140, 248, 0.35);
  border-radius: 4px;
  padding: 0 3px;
  font-weight: 500;
}
````

## File: DevAtlas/src/types/content.ts
````typescript
export type CategoryId = 'languages' | 'frameworks' | 'libraries'

export type LessonLevel = 'core' | 'advanced'

export interface LessonMeta {
  slug: string
  title: string
  summary?: string
  level: LessonLevel
  order: number
}

/** Part khai trong meta.ts: thứ tự và tên, không kèm danh sách bài. */
export interface CoursePartDefinition {
  id: string
  title: string
  level: LessonLevel
  description?: string
}

/** Part sau khi đã gắn bài sinh từ lessons/*.md. */
export interface CoursePart extends CoursePartDefinition {
  lessons: LessonMeta[]
}

export interface DocLink {
  label: string
  url: string
}

export interface QuizItem {
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface LessonFrontmatter {
  title: string
  level: LessonLevel
  course: string
  part: string
  order: number
  goals: string[]
  docs: DocLink[]
  quiz: QuizItem[]
}

export interface TocItem {
  id: string
  label: string
  level: 2 | 3
}

export interface TableData {
  headers: string[]
  rows: string[][]
}

export interface BreakdownRow {
  part: string
  meaning: string
  required: string
  type: string
}

export type LessonBlock =
  | { type: 'html'; html: string }
  | { type: 'heading'; level: 2 | 3; id: string; text: string; html: string }
  | {
      type: 'code'
      code: string
      lang: string
      title?: string
      highlightPlaceholders?: boolean
      isDiagram?: boolean
    }
  | { type: 'breakdown'; headers: string[]; rows: BreakdownRow[]; rawRows: string[][] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; variant: 'info' | 'warning' | 'error' | 'success'; html: string }
  | { type: 'quiz-slot' }

export interface LoadedLesson {
  frontmatter: LessonFrontmatter
  blocks: LessonBlock[]
  toc: TocItem[]
  rawMarkdown: string
}

interface CourseMetaBase {
  slug: string
  track: string
  category: CategoryId
  title: string
  shortTitle: string
  description: string
  icon: string
  orderLabel?: string
  officialDocs?: DocLink[]
}

/** Nội dung file meta.ts: chỉ mô tả course và các Part, không có mảng lessons. */
export interface CourseMetaFile extends CourseMetaBase {
  parts: CoursePartDefinition[]
}

/** Course đã gắn bài, dùng cho Sidebar, CourseHome và điều hướng trước/sau. */
export interface CourseMeta extends CourseMetaBase {
  parts: CoursePart[]
}

export interface CategoryMeta {
  id: CategoryId
  title: string
  subtitle: string
  description: string
  courses: string[]
}

export interface TrackMeta {
  id: string
  title: string
  shortTitle: string
  description: string
  categories: CategoryMeta[]
}
````

## File: DevAtlas/src/views/Cheatsheet.vue
````vue
<script setup lang="ts">
import { BookMarked } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Tra cứu nhanh</p>
      <h1 class="text-foreground">Cheatsheet</h1>
      <p class="text-base text-muted-foreground">
        Tổng hợp cú pháp ngắn gọn cho từng khoá học, kèm tìm kiếm và nút copy.
      </p>
    </header>

    <Alert class="mt-8 rounded-[8px]">
      <BookMarked class="size-4" />
      <AlertTitle>Sẽ triển khai ở Giai đoạn 4</AlertTitle>
      <AlertDescription>
        Trang Cheatsheet sẽ được kết nối dữ liệu từ <code>cheatsheet.ts</code> của từng khoá học ở
        Giai đoạn 4.
      </AlertDescription>
    </Alert>
  </div>
</template>
````

## File: DevAtlas/src/views/CourseHome.vue
````vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowRight, ExternalLink, FileText } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getCategory, getTrack, loadCourseMeta } from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CategoryId, CourseMeta } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? ''))
const categoryId = computed(() => String(route.params.category ?? '') as CategoryId)
const courseSlug = computed(() => String(route.params.course ?? ''))

const track = computed(() => getTrack(trackId.value))
const category = computed(() => getCategory(trackId.value, categoryId.value))

const course = ref<CourseMeta | null>(null)
const loading = ref(true)

watch(
  [trackId, categoryId, courseSlug],
  async ([t, c, s]) => {
    loading.value = true
    course.value = await loadCourseMeta(t, c, s)
    loading.value = false
  },
  { immediate: true },
)

const firstLesson = computed(() => course.value?.parts[0]?.lessons[0] ?? null)
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <div v-if="loading" class="space-y-4 py-6 text-sm text-muted-foreground">
      Đang tải thông tin khoá học...
    </div>

    <template v-else-if="course">
      <!-- Breadcrumb -->
      <nav class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
        <span>/</span>
        <RouterLink :to="`/${trackId}`" class="hover:text-foreground">
          {{ track?.shortTitle ?? trackId }}
        </RouterLink>
        <span>/</span>
        <span>{{ category?.title ?? categoryId }}</span>
        <span>/</span>
        <span class="font-medium text-foreground">{{ course.shortTitle }}</span>
      </nav>

      <!-- Header -->
      <header class="space-y-4 border-b pb-8">
        <div class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-[8px] border bg-surface text-brand">
            <component :is="resolveCourseIcon(course.icon)" class="size-5" />
          </div>
          <Badge variant="secondary" class="rounded-[4px] text-xs font-normal">
            {{ category?.title ?? categoryId }}
          </Badge>
        </div>
        <h1 class="text-foreground">{{ course.title }}</h1>
        <p class="text-base leading-relaxed text-muted-foreground">
          {{ course.description }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <Button
            v-if="firstLesson"
            as-child
            class="rounded-[6px] bg-brand text-primary-foreground hover:bg-brand/90"
          >
            <RouterLink :to="`/${trackId}/${categoryId}/${courseSlug}/${firstLesson.slug}`">
              Bắt đầu từ bài 1
              <ArrowRight class="ml-1.5 size-4" />
            </RouterLink>
          </Button>

          <a
            v-for="doc in course.officialDocs"
            :key="doc.url"
            :href="doc.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 items-center gap-1.5 rounded-[6px] border px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span>{{ doc.label }}</span>
            <ExternalLink class="size-3" />
          </a>
        </div>
      </header>

      <p
        v-if="course.parts.length === 0"
        class="mt-10 rounded-[8px] border border-dashed px-4 py-8 text-sm text-muted-foreground"
      >
        Sắp ra mắt
      </p>

      <div v-else class="mt-10 space-y-10">
        <section
          v-for="part in course.parts"
          :key="part.id"
          class="space-y-3"
        >
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-xl font-semibold tracking-tight">{{ part.title }}</h2>
            <Badge
              v-if="part.level === 'advanced'"
              variant="secondary"
              class="rounded-[4px] text-[11px] font-medium"
            >
              Nâng cao
            </Badge>
          </div>
          <p v-if="part.description" class="text-sm text-muted-foreground">
            {{ part.description }}
          </p>

          <div class="divide-y overflow-hidden rounded-[8px] border">
            <RouterLink
              v-for="lesson in part.lessons"
              :key="lesson.slug"
              :to="`/${trackId}/${categoryId}/${courseSlug}/${lesson.slug}`"
              class="group flex items-start justify-between gap-4 bg-card px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
            >
              <div class="flex items-start gap-3">
                <FileText class="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-brand" />
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-sm font-medium text-foreground group-hover:text-brand">
                      {{ lesson.title }}
                    </span>
                    <Badge
                      v-if="lesson.level === 'advanced'"
                      variant="outline"
                      class="h-4 rounded-[4px] px-1.5 text-[10px]"
                    >
                      Nâng cao
                    </Badge>
                  </div>
                  <p v-if="lesson.summary" class="text-xs text-muted-foreground">
                    {{ lesson.summary }}
                  </p>
                </div>
              </div>
              <ArrowRight
                class="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </RouterLink>
          </div>
        </section>
      </div>
    </template>

    <Alert v-else class="rounded-[8px]">
      <AlertTitle>Không tìm thấy khoá học</AlertTitle>
      <AlertDescription>
        Khoá học <code>{{ trackId }}/{{ categoryId }}/{{ courseSlug }}</code> chưa được đăng ký.
        <RouterLink to="/" class="ml-1 font-medium text-brand hover:underline">
          Về trang chủ
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
````

## File: DevAtlas/src/views/Home.vue
````vue
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, BookOpen } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { recommendedPath } from '@/content/tracks'
import {
  getNonEmptyTracks,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const tracks = computed(() => getNonEmptyTracks())
const activeTrack = computed(() => tracks.value[0])
const visibleCategories = computed(() =>
  activeTrack.value ? getVisibleCategories(activeTrack.value) : [],
)

const coursesMap = ref<Record<string, CourseMeta>>({})

onMounted(async () => {
  if (!activeTrack.value) return
  const list = await loadTrackCourses(activeTrack.value.id)
  const map: Record<string, CourseMeta> = {}
  for (const course of list) {
    map[`${course.track}/${course.category}/${course.slug}`] = course
  }
  coursesMap.value = map
})

function getCourse(trackId: string, categoryId: string, slug: string) {
  return coursesMap.value[`${trackId}/${categoryId}/${slug}`]
}

function totalLessons(course: CourseMeta) {
  return course.parts.reduce((sum, part) => sum + part.lessons.length, 0)
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
    <!-- Hero (gọn, sắc nét, content-first) -->
    <section class="max-w-2xl space-y-5 border-b pb-12">
      <Badge variant="secondary" class="rounded-[6px] px-2.5 py-1 text-xs font-medium">
        Code tiếng Anh · Giải thích tiếng Việt
      </Badge>
      <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-[1.15]">
        Học lập trình rõ ràng, đi từ nền tảng đến thực tế.
      </h1>
      <p class="text-base leading-relaxed text-muted-foreground sm:text-lg">
        Tài liệu học tập theo cấu trúc
        <strong class="font-medium text-foreground">Track → Category → Course → Lesson</strong>.
        Không đăng nhập, không theo dõi tiến độ — chỉ mở lên và đọc.
      </p>
      <div class="flex flex-wrap items-center gap-3 pt-1">
        <Button as-child class="rounded-[6px] bg-brand text-primary-foreground hover:bg-brand/90">
          <RouterLink v-if="activeTrack" :to="`/${activeTrack.id}`">
            Bắt đầu lộ trình Frontend
            <ArrowRight class="ml-1.5 size-4" />
          </RouterLink>
        </Button>
        <Button as-child variant="outline" class="rounded-[6px]">
          <RouterLink to="/frontend/libraries/axios-zod/01-intro">
            <BookOpen class="mr-1.5 size-4" />
            Xem bài mẫu: Axios 01
          </RouterLink>
        </Button>
      </div>
    </section>

    <!-- Lộ trình gợi ý -->
    <section class="border-b py-12" aria-labelledby="roadmap-heading">
      <div class="mb-6 flex flex-col gap-1">
        <h2 id="roadmap-heading" class="text-xl font-semibold tracking-tight">
          Lộ trình học gợi ý
        </h2>
        <p class="text-sm text-muted-foreground">
          Thứ tự đề xuất: JavaScript → TypeScript → Vue → Tailwind → Axios + Zod.
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="item in recommendedPath"
          :key="item.step"
          class="rounded-[8px] border bg-surface p-5 transition-colors duration-150"
        >
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="font-mono text-xs text-muted-foreground">0{{ item.step }}</span>
            <Badge
              :variant="item.step === 1 ? 'default' : 'secondary'"
              class="rounded-[4px] px-2 py-0.5 text-[11px] font-medium"
              :class="item.step === 1 ? 'bg-brand text-primary-foreground' : ''"
            >
              {{ item.label }}
            </Badge>
          </div>
          <h3 class="text-base font-semibold tracking-tight text-foreground">
            {{ item.title }}
          </h3>
          <p class="mt-1 text-sm text-muted-foreground">
            {{ item.coursesText }}
          </p>
        </div>
      </div>
    </section>

    <!-- 3 khối Category theo Track -->
    <section v-if="activeTrack" class="space-y-12 pt-12" aria-labelledby="categories-heading">
      <div class="flex flex-col gap-1">
        <p class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {{ activeTrack.title }}
        </p>
        <h2 id="categories-heading" class="text-2xl font-semibold tracking-tight">
          Danh mục khoá học
        </h2>
      </div>

      <div
        v-for="category in visibleCategories"
        :key="category.id"
        class="space-y-4"
      >
        <div class="border-b pb-3">
          <div class="flex flex-wrap items-baseline gap-2">
            <h3 class="text-lg font-semibold tracking-tight text-foreground">
              {{ category.title }}
            </h3>
            <span class="text-sm text-muted-foreground">— {{ category.subtitle }}</span>
          </div>
          <p class="mt-1 text-sm text-muted-foreground">
            {{ category.description }}
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink
            v-for="slug in category.courses"
            :key="slug"
            :to="`/${activeTrack.id}/${category.id}/${slug}`"
            class="group block focus-visible:rounded-[8px]"
          >
            <Card
              class="h-full rounded-[8px] border bg-card transition-colors duration-150 group-hover:border-brand/50 group-hover:bg-surface"
            >
              <CardHeader class="space-y-3 pb-3">
                <div class="flex items-center justify-between gap-2">
                  <div
                    class="flex size-9 items-center justify-center rounded-[6px] border bg-background text-foreground transition-colors group-hover:border-brand/40 group-hover:text-brand"
                  >
                    <component
                      :is="
                        resolveCourseIcon(
                          getCourse(activeTrack.id, category.id, slug)?.icon ?? 'BookOpen',
                        )
                      "
                      class="size-4"
                    />
                  </div>
                  <Badge
                    v-if="getCourse(activeTrack.id, category.id, slug)?.orderLabel"
                    variant="secondary"
                    class="rounded-[4px] text-[11px] font-normal"
                  >
                    {{ getCourse(activeTrack.id, category.id, slug)?.orderLabel }}
                  </Badge>
                </div>
                <CardTitle class="text-base font-semibold tracking-tight">
                  {{ getCourse(activeTrack.id, category.id, slug)?.title ?? slug }}
                </CardTitle>
                <CardDescription class="line-clamp-3 text-sm leading-relaxed">
                  {{
                    getCourse(activeTrack.id, category.id, slug)?.description ??
                    'Đang tải thông tin khoá học...'
                  }}
                </CardDescription>
              </CardHeader>
              <CardContent
                v-if="getCourse(activeTrack.id, category.id, slug)"
                class="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground"
              >
                <span v-if="totalLessons(getCourse(activeTrack.id, category.id, slug)!) === 0">
                  Sắp ra mắt
                </span>
                <span v-else>
                  {{ getCourse(activeTrack.id, category.id, slug)!.parts.length }} Part ·
                  {{ totalLessons(getCourse(activeTrack.id, category.id, slug)!) }} bài
                </span>
                <span class="inline-flex items-center gap-1 font-medium text-brand">
                  Xem
                  <ArrowRight class="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Footer note -->
    <footer class="mt-16 border-t pt-6 text-xs text-muted-foreground">
      <p>
        DevAtlas — Giai đoạn 1 (khung giao diện, dữ liệu khoá học mẫu để kiểm thử). Không lưu
        trạng thái hay tiến độ học của người dùng.
      </p>
    </footer>
  </div>
</template>
````

## File: DevAtlas/src/views/Lesson.vue
````vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { CircleCheck, Info, OctagonX, TriangleAlert } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import CodeBlock from '@/components/CodeBlock.vue'
import DocsReference from '@/components/DocsReference.vue'
import LessonLayout from '@/components/LessonLayout.vue'
import Quiz from '@/components/Quiz.vue'
import SyntaxBreakdown from '@/components/SyntaxBreakdown.vue'
import {
  getCategory,
  getLessonNeighbors,
  getTrack,
  loadCourseMeta,
} from '@/composables/useContent'
import { loadLessonContent } from '@/composables/useLessons'
import type { CategoryId, CourseMeta, LoadedLesson } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? ''))
const categoryId = computed(() => String(route.params.category ?? '') as CategoryId)
const courseSlug = computed(() => String(route.params.course ?? ''))
const lessonSlug = computed(() => String(route.params.lesson ?? ''))

const track = computed(() => getTrack(trackId.value))
const category = computed(() => getCategory(trackId.value, categoryId.value))
const basePath = computed(() => `/${trackId.value}/${categoryId.value}/${courseSlug.value}`)

const course = ref<CourseMeta | null>(null)
const lesson = ref<LoadedLesson | null>(null)
const loading = ref(true)

watch(
  [trackId, categoryId, courseSlug, lessonSlug],
  async ([t, c, s, l]) => {
    loading.value = true
    const [courseMeta, lessonData] = await Promise.all([
      loadCourseMeta(t, c, s),
      loadLessonContent(t, c, s, l),
    ])
    course.value = courseMeta
    lesson.value = lessonData
    loading.value = false
  },
  { immediate: true },
)

const neighbors = computed(() =>
  course.value
    ? getLessonNeighbors(course.value, lessonSlug.value)
    : { prev: null, next: null, current: null },
)

const resolvedTitle = computed(
  () => lesson.value?.frontmatter.title || neighbors.value.current?.title || lessonSlug.value,
)

const resolvedLevel = computed(
  () => lesson.value?.frontmatter.level ?? neighbors.value.current?.level ?? 'core',
)

const resolvedPartTitle = computed(() => lesson.value?.frontmatter.part || undefined)

function calloutClasses(variant: 'info' | 'warning' | 'error' | 'success'): string {
  switch (variant) {
    case 'warning':
      return 'border-l-warning bg-warning-bg'
    case 'error':
      return 'border-l-error bg-error-bg'
    case 'success':
      return 'border-l-success bg-success-bg'
    default:
      return 'border-l-info bg-info-bg'
  }
}

function calloutIcon(variant: 'info' | 'warning' | 'error' | 'success') {
  switch (variant) {
    case 'warning':
      return TriangleAlert
    case 'error':
      return OctagonX
    case 'success':
      return CircleCheck
    default:
      return Info
  }
}

function calloutIconClass(variant: 'info' | 'warning' | 'error' | 'success'): string {
  switch (variant) {
    case 'warning':
      return 'text-warning'
    case 'error':
      return 'text-error'
    case 'success':
      return 'text-success'
    default:
      return 'text-info'
  }
}
</script>

<template>
  <div v-if="loading" class="mx-auto max-w-[720px] px-4 py-12 text-sm text-muted-foreground sm:px-6">
    Đang tải bài học...
  </div>

  <!-- Real rendered Markdown lesson -->
  <LessonLayout
    v-else-if="course && (lesson || neighbors.current)"
    :title="resolvedTitle"
    :level="resolvedLevel"
    :course-title="course.shortTitle"
    :part-title="resolvedPartTitle"
    :toc="lesson?.toc ?? []"
    :prev="neighbors.prev"
    :next="neighbors.next"
    :base-path="basePath"
  >
    <template #breadcrumb>
      <nav
        class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
        aria-label="Breadcrumb"
      >
        <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
        <span>/</span>
        <RouterLink :to="`/${trackId}`" class="hover:text-foreground">
          {{ track?.shortTitle ?? trackId }}
        </RouterLink>
        <span>/</span>
        <span>{{ category?.title ?? categoryId }}</span>
        <span>/</span>
        <RouterLink :to="basePath" class="hover:text-foreground">
          {{ course.shortTitle }}
        </RouterLink>
        <span>/</span>
        <span class="font-medium text-foreground">{{ lessonSlug }}</span>
      </nav>
    </template>

    <!-- Rendered lesson blocks -->
    <div v-if="lesson" class="lesson-prose">
      <template v-for="(block, idx) in lesson.blocks" :key="idx">
        <!-- Heading h2 / h3 -->
        <h2
          v-if="block.type === 'heading' && block.level === 2"
          :id="block.id"
          class="group mt-10 mb-4 scroll-mt-24 border-b pb-2 text-[26px] font-semibold tracking-tight text-foreground first:mt-0"
        >
          <a
            :href="`#${block.id}`"
            class="no-underline! text-foreground! hover:text-brand!"
            v-html="block.html"
          />
        </h2>

        <h3
          v-else-if="block.type === 'heading' && block.level === 3"
          :id="block.id"
          class="mt-7 mb-3 scroll-mt-24 text-[20px] font-semibold tracking-tight text-foreground"
          v-html="block.html"
        />

        <!-- Code block (Shiki + Copy + Layer 1 placeholders) -->
        <CodeBlock
          v-else-if="block.type === 'code'"
          :code="block.code"
          :lang="block.lang"
          :title="block.title"
          :highlight-placeholders="block.highlightPlaceholders"
          :is-diagram="block.isDiagram"
        />

        <!-- Layer 2 Syntax Breakdown Table -->
        <SyntaxBreakdown
          v-else-if="block.type === 'breakdown'"
          :headers="block.headers"
          :rows="block.rows"
        />

        <!-- Regular Markdown Table (using shadcn-vue Table) -->
        <div
          v-else-if="block.type === 'table'"
          class="my-5 overflow-hidden rounded-[8px] border bg-card"
        >
          <Table>
            <TableHeader class="bg-surface">
              <TableRow class="hover:bg-surface">
                <TableHead
                  v-for="(header, hIdx) in block.headers"
                  :key="hIdx"
                  class="h-10 px-4 text-xs font-semibold tracking-wide text-muted-foreground"
                  v-html="header"
                />
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow
                v-for="(row, rIdx) in block.rows"
                :key="rIdx"
                class="align-top transition-colors hover:bg-surface/60"
              >
                <TableCell
                  v-for="(cell, cIdx) in row"
                  :key="cIdx"
                  class="px-4 py-3 text-sm leading-relaxed text-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
                  v-html="cell"
                />
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <!-- Stripe-style Callout -->
        <div
          v-else-if="block.type === 'callout'"
          class="lesson-callout my-5 flex items-start gap-3 rounded-[8px] border border-l-[3px] px-4 py-3.5"
          :class="calloutClasses(block.variant)"
        >
          <component
            :is="calloutIcon(block.variant)"
            class="mt-0.5 size-4 shrink-0"
            :class="calloutIconClass(block.variant)"
          />
          <div class="min-w-0 flex-1 text-foreground" v-html="block.html" />
        </div>

        <!-- Interactive Quiz Slot (reads frontmatter quiz, no persistence) -->
        <Quiz
          v-else-if="block.type === 'quiz-slot'"
          :items="lesson.frontmatter.quiz"
        />

        <!-- Standard Markdown HTML block -->
        <div v-else-if="block.type === 'html'" v-html="block.html" />
      </template>
    </div>

    <!-- Placeholder for Stage 1 sample lessons without .md file yet -->
    <Alert v-else class="rounded-[8px] border-l-[3px] border-l-info bg-info-bg">
      <Info class="size-4 text-info" />
      <AlertTitle>Bài học chưa có nội dung</AlertTitle>
      <AlertDescription class="mt-1 text-sm leading-relaxed">
        File Markdown cho bài <code>{{ lessonSlug }}.md</code> chưa được viết (sẽ bổ sung ở
        <strong>Giai đoạn 3</strong>). Bạn có thể xem bài mẫu đã render hoàn chỉnh tại
        <RouterLink
          to="/frontend/libraries/axios-zod/01-intro"
          class="font-medium text-brand hover:underline"
        >
          Axios + Zod — 01. Giới thiệu
        </RouterLink>.
      </AlertDescription>
    </Alert>

    <!-- DocsReference card at the bottom of the lesson -->
    <template #docs>
      <DocsReference
        v-if="lesson && lesson.frontmatter.docs.length > 0"
        :docs="lesson.frontmatter.docs"
      />
    </template>
  </LessonLayout>

  <!-- Not found -->
  <div v-else class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <Alert class="rounded-[8px]">
      <AlertTitle>Không tìm thấy bài học</AlertTitle>
      <AlertDescription>
        Bài học <code>{{ lessonSlug }}</code> không tồn tại trong khoá học này.
        <RouterLink :to="basePath" class="ml-1 font-medium text-brand hover:underline">
          Quay về trang khoá học
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
````

## File: DevAtlas/src/views/Playground.vue
````vue
<script setup lang="ts">
import { FlaskConical } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Thử nghiệm</p>
      <h1 class="text-foreground">Playground</h1>
      <p class="text-base text-muted-foreground">
        Thử gọi API thật với Axios và kiểm tra dữ liệu bằng Zod (JSONPlaceholder / DummyJSON).
      </p>
    </header>

    <Alert class="mt-8 rounded-[8px]">
      <FlaskConical class="size-4" />
      <AlertTitle>Sẽ triển khai ở Giai đoạn 4</AlertTitle>
      <AlertDescription>
        Trang Playground sẽ được xây dựng sau khi hoàn thành khung bài học và nội dung khoá học.
      </AlertDescription>
    </Alert>
  </div>
</template>
````

## File: DevAtlas/src/views/TrackHome.vue
````vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowRight, Inbox } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  getTrack,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? 'frontend'))
const track = computed(() => getTrack(trackId.value))
const visibleCategories = computed(() =>
  track.value ? getVisibleCategories(track.value) : [],
)

const coursesMap = ref<Record<string, CourseMeta>>({})

watch(
  trackId,
  async (id) => {
    const list = await loadTrackCourses(id)
    const map: Record<string, CourseMeta> = {}
    for (const course of list) {
      map[`${course.track}/${course.category}/${course.slug}`] = course
    }
    coursesMap.value = map
  },
  { immediate: true },
)

function getCourse(categoryId: string, slug: string) {
  return coursesMap.value[`${trackId.value}/${categoryId}/${slug}`]
}

function totalLessons(course: CourseMeta) {
  return course.parts.reduce((sum, part) => sum + part.lessons.length, 0)
}
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <template v-if="track">
      <!-- Breadcrumb -->
      <div class="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
        <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
        <span>/</span>
        <span class="font-medium text-foreground">{{ track.shortTitle }}</span>
      </div>

      <header class="space-y-3 border-b pb-8">
        <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">
          Track
        </p>
        <h1 class="text-foreground">{{ track.title }}</h1>
        <p class="text-base leading-relaxed text-muted-foreground">
          {{ track.description }}
        </p>
      </header>

      <!-- Visible Categories -->
      <div v-if="visibleCategories.length > 0" class="mt-10 space-y-10">
        <section
          v-for="category in visibleCategories"
          :key="category.id"
          class="space-y-4"
        >
          <div>
            <div class="flex flex-wrap items-baseline gap-2">
              <h2 class="text-xl font-semibold tracking-tight">{{ category.title }}</h2>
              <span class="text-sm text-muted-foreground">{{ category.subtitle }}</span>
            </div>
            <p class="mt-1 text-sm text-muted-foreground">{{ category.description }}</p>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <RouterLink
              v-for="slug in category.courses"
              :key="slug"
              :to="`/${track.id}/${category.id}/${slug}`"
              class="group block focus-visible:rounded-[8px]"
            >
              <Card
                class="h-full rounded-[8px] border bg-card transition-colors duration-150 group-hover:border-brand/50 group-hover:bg-surface"
              >
                <CardHeader class="space-y-2 pb-3">
                  <div class="flex items-center justify-between gap-2">
                    <div
                      class="flex size-8 items-center justify-center rounded-[6px] border bg-background text-foreground group-hover:text-brand"
                    >
                      <component
                        :is="resolveCourseIcon(getCourse(category.id, slug)?.icon ?? 'BookOpen')"
                        class="size-4"
                      />
                    </div>
                    <Badge
                      v-if="getCourse(category.id, slug)?.orderLabel"
                      variant="secondary"
                      class="rounded-[4px] text-[11px]"
                    >
                      {{ getCourse(category.id, slug)?.orderLabel }}
                    </Badge>
                  </div>
                  <CardTitle class="text-base font-semibold">
                    {{ getCourse(category.id, slug)?.title ?? slug }}
                  </CardTitle>
                  <CardDescription class="text-sm leading-relaxed">
                    {{ getCourse(category.id, slug)?.description }}
                  </CardDescription>
                </CardHeader>
                <CardContent
                  v-if="getCourse(category.id, slug)"
                  class="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground"
                >
                  <span v-if="totalLessons(getCourse(category.id, slug)!) === 0">
                    Sắp ra mắt
                  </span>
                  <span v-else>
                    {{ getCourse(category.id, slug)!.parts.length }} Part ·
                    {{ totalLessons(getCourse(category.id, slug)!) }} bài
                  </span>
                  <span class="inline-flex items-center gap-1 font-medium text-brand">
                    Mở khoá học
                    <ArrowRight class="size-3.5" />
                  </span>
                </CardContent>
              </Card>
            </RouterLink>
          </div>
        </section>
      </div>

      <!-- Empty track state -->
      <Alert v-else class="mt-8 rounded-[8px]">
        <Inbox class="size-4" />
        <AlertTitle>Track chưa có nội dung</AlertTitle>
        <AlertDescription>
          Các category trong {{ track.title }} hiện đang trống nên được ẩn tự động. Khi thêm khoá học
          vào <code>src/content/{{ track.id }}/</code> và đăng ký trong <code>tracks.ts</code>,
          chúng sẽ tự động hiển thị mà không cần sửa khung.
        </AlertDescription>
      </Alert>
    </template>

    <Alert v-else class="rounded-[8px]">
      <AlertTitle>Không tìm thấy Track</AlertTitle>
      <AlertDescription>
        Track <code>{{ trackId }}</code> chưa được khai báo trong <code>tracks.ts</code>.
        <RouterLink to="/" class="ml-1 font-medium text-brand hover:underline">
          Về trang chủ
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
````

## File: DevAtlas/src/App.vue
````vue
<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { isDark } = useTheme()

// Trang Home dùng layout rộng rãi hơn; các trang docs/course/lesson dùng layout 3 cột.
const showDocsSidebar = computed(() => route.name !== 'home')
</script>

<template>
  <TooltipProvider :delay-duration="250">
    <div class="min-h-screen bg-background text-foreground">
      <Navbar />

      <div
        v-if="showDocsSidebar"
        class="mx-auto flex max-w-[1440px]"
      >
        <!-- Left Sidebar (Desktop: 260px sticky) -->
        <aside
          class="hidden w-[260px] shrink-0 border-r lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)]"
          aria-label="Sidebar khoá học"
        >
          <Sidebar />
        </aside>

        <!-- Center Content + Optional Right TOC (rendered by Lesson / Course views) -->
        <div class="min-w-0 flex-1">
          <RouterView />
        </div>
      </div>

      <main v-else class="min-h-[calc(100vh-3.5rem)]">
        <RouterView />
      </main>

      <Toaster
        position="bottom-right"
        :theme="isDark ? 'dark' : 'light'"
      />
    </div>
  </TooltipProvider>
</template>
````

## File: DevAtlas/src/main.ts
````typescript
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import 'vue-sonner/style.css'
import '@/styles/tokens.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
````

## File: DevAtlas/src/vite-env.d.ts
````typescript
/// <reference types="vite/client" />
````

## File: DevAtlas/.gitignore
````
# Created by https://www.toptal.com/developers/gitignore/api/aspnetcore,csharp,node,visualstudio,visualstudiocode,vue,vuejs
# Edit at https://www.toptal.com/developers/gitignore?templates=aspnetcore,csharp,node,visualstudio,visualstudiocode,vue,vuejs

### ASPNETCore ###
## Ignore Visual Studio temporary files, build results, and
## files generated by popular Visual Studio add-ons.

# User-specific files
*.suo
*.user
*.userosscache
*.sln.docstates

# User-specific files (MonoDevelop/Xamarin Studio)
*.userprefs

# Build results
[Dd]ebug/
[Dd]ebugPublic/
[Rr]elease/
[Rr]eleases/
x64/
x86/
bld/
[Bb]in/
[Oo]bj/
[Ll]og/

# Visual Studio 2015 cache/options directory
.vs/
# Uncomment if you have tasks that create the project's static files in wwwroot
#wwwroot/

# MSTest test Results
[Tt]est[Rr]esult*/
[Bb]uild[Ll]og.*

# NUNIT
*.VisualState.xml
TestResult.xml

# Build Results of an ATL Project
[Dd]ebugPS/
[Rr]eleasePS/
dlldata.c

# DNX
project.lock.json
project.fragment.lock.json
artifacts/

*_i.c
*_p.c
*_i.h
*.ilk
*.meta
*.obj
*.pch
*.pdb
*.pgc
*.pgd
*.rsp
*.sbr
*.tlb
*.tli
*.tlh
*.tmp
*.tmp_proj
*.log
*.vspscc
*.vssscc
.builds
*.pidb
*.svclog
*.scc

# Chutzpah Test files
_Chutzpah*

# Visual C++ cache files
ipch/
*.aps
*.ncb
*.opendb
*.opensdf
*.sdf
*.cachefile
*.VC.db
*.VC.VC.opendb

# Visual Studio profiler
*.psess
*.vsp
*.vspx
*.sap

# TFS 2012 Local Workspace
$tf/

# Guidance Automation Toolkit
*.gpState

# ReSharper is a .NET coding add-in
_ReSharper*/
*.[Rr]e[Ss]harper
*.DotSettings.user

# JustCode is a .NET coding add-in
.JustCode

# TeamCity is a build add-in
_TeamCity*

# DotCover is a Code Coverage Tool
*.dotCover

# Visual Studio code coverage results
*.coverage
*.coveragexml

# NCrunch
_NCrunch_*
.*crunch*.local.xml
nCrunchTemp_*

# MightyMoose
*.mm.*
AutoTest.Net/

# Web workbench (sass)
.sass-cache/

# Installshield output folder
[Ee]xpress/

# DocProject is a documentation generator add-in
DocProject/buildhelp/
DocProject/Help/*.HxT
DocProject/Help/*.HxC
DocProject/Help/*.hhc
DocProject/Help/*.hhk
DocProject/Help/*.hhp
DocProject/Help/Html2
DocProject/Help/html

# Click-Once directory
publish/

# Publish Web Output
*.[Pp]ublish.xml
*.azurePubxml
# TODO: Comment the next line if you want to checkin your web deploy settings
# but database connection strings (with potential passwords) will be unencrypted
*.pubxml
*.publishproj

# Microsoft Azure Web App publish settings. Comment the next line if you want to
# checkin your Azure Web App publish settings, but sensitive information contained
# in these scripts will be unencrypted
PublishScripts/

# NuGet Packages
*.nupkg
# The packages folder can be ignored because of Package Restore
**/packages/*
# except build/, which is used as an MSBuild target.
!**/packages/build/
# Uncomment if necessary however generally it will be regenerated when needed
#!**/packages/repositories.config
# NuGet v3's project.json files produces more ignoreable files
*.nuget.props
*.nuget.targets

# Microsoft Azure Build Output
csx/
*.build.csdef

# Microsoft Azure Emulator
ecf/
rcf/

# Windows Store app package directories and files
AppPackages/
BundleArtifacts/
Package.StoreAssociation.xml
_pkginfo.txt

# Visual Studio cache files
# files ending in .cache can be ignored
*.[Cc]ache
# but keep track of directories ending in .cache
!*.[Cc]ache/

# Others
ClientBin/
~$*
*~
*.dbmdl
*.dbproj.schemaview
*.jfm
*.pfx
*.publishsettings
node_modules/
orleans.codegen.cs

# Since there are multiple workflows, uncomment next line to ignore bower_components
# (https://github.com/github/gitignore/pull/1529#issuecomment-104372622)
#bower_components/

# RIA/Silverlight projects
Generated_Code/

# Backup & report files from converting an old project file
# to a newer Visual Studio version. Backup files are not needed,
# because we have git ;-)
_UpgradeReport_Files/
Backup*/
UpgradeLog*.XML
UpgradeLog*.htm

# SQL Server files
*.mdf
*.ldf

# Business Intelligence projects
*.rdl.data
*.bim.layout
*.bim_*.settings

# Microsoft Fakes
FakesAssemblies/

# GhostDoc plugin setting file
*.GhostDoc.xml

# Node.js Tools for Visual Studio
.ntvs_analysis.dat

# Visual Studio 6 build log
*.plg

# Visual Studio 6 workspace options file
*.opt

# Visual Studio LightSwitch build output
**/*.HTMLClient/GeneratedArtifacts
**/*.DesktopClient/GeneratedArtifacts
**/*.DesktopClient/ModelManifest.xml
**/*.Server/GeneratedArtifacts
**/*.Server/ModelManifest.xml
_Pvt_Extensions

# Paket dependency manager
.paket/paket.exe
paket-files/

# FAKE - F# Make
.fake/

# JetBrains Rider
.idea/
*.sln.iml

# CodeRush
.cr/

# Python Tools for Visual Studio (PTVS)
__pycache__/
*.pyc

# Cake - Uncomment if you are using it
# tools/

### Csharp ###
##
## Get latest from https://github.com/github/gitignore/blob/main/VisualStudio.gitignore

# User-specific files
*.rsuser

# User-specific files (MonoDevelop/Xamarin Studio)

# Mono auto generated files
mono_crash.*

# Build results
[Ww][Ii][Nn]32/
[Aa][Rr][Mm]/
[Aa][Rr][Mm]64/
[Ll]ogs/

# Visual Studio 2015/2017 cache/options directory
# Uncomment if you have tasks that create the project's static files in wwwroot

# Visual Studio 2017 auto generated files
Generated\ Files/

# MSTest test Results

# NUnit
nunit-*.xml

# Build Results of an ATL Project

# Benchmark Results
BenchmarkDotNet.Artifacts/

# .NET Core

# ASP.NET Scaffolding
ScaffoldingReadMe.txt

# StyleCop
StyleCopReport.xml

# Files built by Visual Studio
*_h.h
*.iobj
*.ipdb
*_wpftmp.csproj
*.tlog

# Chutzpah Test files

# Visual C++ cache files

# Visual Studio profiler

# Visual Studio Trace Files
*.e2e

# TFS 2012 Local Workspace

# Guidance Automation Toolkit

# ReSharper is a .NET coding add-in

# TeamCity is a build add-in

# DotCover is a Code Coverage Tool

# AxoCover is a Code Coverage Tool
.axoCover/*
!.axoCover/settings.json

# Coverlet is a free, cross platform Code Coverage Tool
coverage*.json
coverage*.xml
coverage*.info

# Visual Studio code coverage results

# NCrunch

# MightyMoose

# Web workbench (sass)

# Installshield output folder

# DocProject is a documentation generator add-in

# Click-Once directory

# Publish Web Output
# Note: Comment the next line if you want to checkin your web deploy settings,
# but database connection strings (with potential passwords) will be unencrypted

# Microsoft Azure Web App publish settings. Comment the next line if you want to
# checkin your Azure Web App publish settings, but sensitive information contained
# in these scripts will be unencrypted

# NuGet Packages
# NuGet Symbol Packages
*.snupkg
# The packages folder can be ignored because of Package Restore
**/[Pp]ackages/*
# except build/, which is used as an MSBuild target.
!**/[Pp]ackages/build/
# Uncomment if necessary however generally it will be regenerated when needed
#!**/[Pp]ackages/repositories.config
# NuGet v3's project.json files produces more ignorable files

# Microsoft Azure Build Output

# Microsoft Azure Emulator

# Windows Store app package directories and files
*.appx
*.appxbundle
*.appxupload

# Visual Studio cache files
# files ending in .cache can be ignored
# but keep track of directories ending in .cache
!?*.[Cc]ache/

# Others

# Including strong name files can present a security risk
# (https://github.com/github/gitignore/pull/2483#issue-259490424)
#*.snk

# Since there are multiple workflows, uncomment next line to ignore bower_components
# (https://github.com/github/gitignore/pull/1529#issuecomment-104372622)

# RIA/Silverlight projects

# Backup & report files from converting an old project file
# to a newer Visual Studio version. Backup files are not needed,
# because we have git ;-)
ServiceFabricBackup/
*.rptproj.bak

# SQL Server files
*.ndf

# Business Intelligence projects
*.rptproj.rsuser
*- [Bb]ackup.rdl
*- [Bb]ackup ([0-9]).rdl
*- [Bb]ackup ([0-9][0-9]).rdl

# Microsoft Fakes

# GhostDoc plugin setting file

# Node.js Tools for Visual Studio

# Visual Studio 6 build log

# Visual Studio 6 workspace options file

# Visual Studio 6 auto-generated workspace file (contains which files were open etc.)
*.vbw

# Visual Studio 6 auto-generated project file (contains which files were open etc.)
*.vbp

# Visual Studio 6 workspace and project file (working project files containing files to include in project)
*.dsw
*.dsp

# Visual Studio 6 technical files

# Visual Studio LightSwitch build output

# Paket dependency manager

# FAKE - F# Make

# CodeRush personal settings
.cr/personal

# Python Tools for Visual Studio (PTVS)

# Cake - Uncomment if you are using it
# tools/**
# !tools/packages.config

# Tabs Studio
*.tss

# Telerik's JustMock configuration file
*.jmconfig

# BizTalk build output
*.btp.cs
*.btm.cs
*.odx.cs
*.xsd.cs

# OpenCover UI analysis results
OpenCover/

# Azure Stream Analytics local run output
ASALocalRun/

# MSBuild Binary and Structured Log
*.binlog

# NVidia Nsight GPU debugger configuration file
*.nvuser

# MFractors (Xamarin productivity tool) working folder
.mfractor/

# Local History for Visual Studio
.localhistory/

# Visual Studio History (VSHistory) files
.vshistory/

# BeatPulse healthcheck temp database
healthchecksdb

# Backup folder for Package Reference Convert tool in Visual Studio 2017
MigrationBackup/

# Ionide (cross platform F# VS Code tools) working folder
.ionide/

# Fody - auto-generated XML schema
FodyWeavers.xsd

# VS Code files for those working on multiple tools
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json
*.code-workspace

# Local History for Visual Studio Code
.history/

# Windows Installer files from build outputs
*.cab
*.msi
*.msix
*.msm
*.msp

# JetBrains Rider

### Node ###
# Logs
logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*
.pnpm-debug.log*

# Diagnostic reports (https://nodejs.org/api/report.html)
report.[0-9]*.[0-9]*.[0-9]*.[0-9]*.json

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov

# Coverage directory used by tools like istanbul
coverage
*.lcov

# nyc test coverage
.nyc_output

# Grunt intermediate storage (https://gruntjs.com/creating-plugins#storing-task-files)
.grunt

# Bower dependency directory (https://bower.io/)
bower_components

# node-waf configuration
.lock-wscript

# Compiled binary addons (https://nodejs.org/api/addons.html)
build/Release

# Dependency directories
jspm_packages/

# Snowpack dependency directory (https://snowpack.dev/)
web_modules/

# TypeScript cache
*.tsbuildinfo

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional stylelint cache
.stylelintcache

# Microbundle cache
.rpt2_cache/
.rts2_cache_cjs/
.rts2_cache_es/
.rts2_cache_umd/

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variable files
.env
.env.development.local
.env.test.local
.env.production.local
.env.local

# parcel-bundler cache (https://parceljs.org/)
.cache
.parcel-cache

# Next.js build output
.next
out

# Nuxt.js build / generate output
.nuxt
dist

# Gatsby files
.cache/
# Comment in the public line in if your project uses Gatsby and not Next.js
# https://nextjs.org/blog/next-9-1#public-directory-support
# public

# vuepress build output
.vuepress/dist

# vuepress v2.x temp and cache directory
.temp

# Docusaurus cache and generated files
.docusaurus

# Serverless directories
.serverless/

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# TernJS port file
.tern-port

# Stores VSCode versions used for testing VSCode extensions
.vscode-test

# yarn v2
.yarn/cache
.yarn/unplugged
.yarn/build-state.yml
.yarn/install-state.gz
.pnp.*

### Node Patch ###
# Serverless Webpack directories
.webpack/

# Optional stylelint cache

# SvelteKit build / generate output
.svelte-kit

### VisualStudioCode ###
!.vscode/*.code-snippets

# Local History for Visual Studio Code

# Built Visual Studio Code Extensions
*.vsix

### VisualStudioCode Patch ###
# Ignore all local history of files
.history
.ionide

### Vue ###
# gitignore template for Vue.js projects
#
# Recommended template: Node.gitignore

# TODO: where does this rule come from?
docs/_book

# TODO: where does this rule come from?
test/

### Vuejs ###
# Recommended template: Node.gitignore

dist/
npm-debug.log
yarn-error.log

### VisualStudio ###

# User-specific files

# User-specific files (MonoDevelop/Xamarin Studio)

# Mono auto generated files

# Build results

# Visual Studio 2015/2017 cache/options directory
# Uncomment if you have tasks that create the project's static files in wwwroot

# Visual Studio 2017 auto generated files

# MSTest test Results

# NUnit

# Build Results of an ATL Project

# Benchmark Results

# .NET Core

# ASP.NET Scaffolding

# StyleCop

# Files built by Visual Studio

# Chutzpah Test files

# Visual C++ cache files

# Visual Studio profiler

# Visual Studio Trace Files

# TFS 2012 Local Workspace

# Guidance Automation Toolkit

# ReSharper is a .NET coding add-in

# TeamCity is a build add-in

# DotCover is a Code Coverage Tool

# AxoCover is a Code Coverage Tool

# Coverlet is a free, cross platform Code Coverage Tool

# Visual Studio code coverage results

# NCrunch

# MightyMoose

# Web workbench (sass)

# Installshield output folder

# DocProject is a documentation generator add-in

# Click-Once directory

# Publish Web Output
# Note: Comment the next line if you want to checkin your web deploy settings,
# but database connection strings (with potential passwords) will be unencrypted

# Microsoft Azure Web App publish settings. Comment the next line if you want to
# checkin your Azure Web App publish settings, but sensitive information contained
# in these scripts will be unencrypted

# NuGet Packages
# NuGet Symbol Packages
# The packages folder can be ignored because of Package Restore
# except build/, which is used as an MSBuild target.
# Uncomment if necessary however generally it will be regenerated when needed
# NuGet v3's project.json files produces more ignorable files

# Microsoft Azure Build Output

# Microsoft Azure Emulator

# Windows Store app package directories and files

# Visual Studio cache files
# files ending in .cache can be ignored
# but keep track of directories ending in .cache

# Others

# Including strong name files can present a security risk
# (https://github.com/github/gitignore/pull/2483#issue-259490424)

# Since there are multiple workflows, uncomment next line to ignore bower_components
# (https://github.com/github/gitignore/pull/1529#issuecomment-104372622)

# RIA/Silverlight projects

# Backup & report files from converting an old project file
# to a newer Visual Studio version. Backup files are not needed,
# because we have git ;-)

# SQL Server files

# Business Intelligence projects

# Microsoft Fakes

# GhostDoc plugin setting file

# Node.js Tools for Visual Studio

# Visual Studio 6 build log

# Visual Studio 6 workspace options file

# Visual Studio 6 auto-generated workspace file (contains which files were open etc.)

# Visual Studio 6 auto-generated project file (contains which files were open etc.)

# Visual Studio 6 workspace and project file (working project files containing files to include in project)

# Visual Studio 6 technical files

# Visual Studio LightSwitch build output

# Paket dependency manager

# FAKE - F# Make

# CodeRush personal settings

# Python Tools for Visual Studio (PTVS)

# Cake - Uncomment if you are using it
# tools/**
# !tools/packages.config

# Tabs Studio

# Telerik's JustMock configuration file

# BizTalk build output

# OpenCover UI analysis results

# Azure Stream Analytics local run output

# MSBuild Binary and Structured Log

# NVidia Nsight GPU debugger configuration file

# MFractors (Xamarin productivity tool) working folder

# Local History for Visual Studio

# Visual Studio History (VSHistory) files

# BeatPulse healthcheck temp database

# Backup folder for Package Reference Convert tool in Visual Studio 2017

# Ionide (cross platform F# VS Code tools) working folder

# Fody - auto-generated XML schema

# VS Code files for those working on multiple tools

# Local History for Visual Studio Code

# Windows Installer files from build outputs

# JetBrains Rider

### VisualStudio Patch ###
# Additional files built by Visual Studio

# End of https://www.toptal.com/developers/gitignore/api/aspnetcore,csharp,node,visualstudio,visualstudiocode,vue,vuejs
````

## File: DevAtlas/AGENT.md
````markdown
# DỰ ÁN: NỀN TẢNG HỌC TẬP LẬP TRÌNH (tiếng Việt)

Web học tập (KHÔNG phải project thực hành), deploy Vercel, 1 project duy nhất.
Web chỉ hiển thị nội dung: KHÔNG có đăng nhập, KHÔNG theo dõi tiến độ học,
KHÔNG lưu trạng thái người học.

Cấu trúc nội dung 4 tầng: Track → Category → Course → Lesson.

- Track: Frontend, Backend (Backend để trống, thêm sau, khung KHÔNG được phải sửa code)
- Category (3 loại cố định cho mỗi track):
  - `languages`  = Programming Languages (JavaScript, TypeScript)
  - `frameworks` = Frameworks (Vue, gồm Vue Router + Pinia)
  - `libraries`  = Libraries & Tools (Tailwind CSS, Axios + Zod)
- Category rỗng thì ẩn trên giao diện.
- Mẹo phân biệt: Language là thứ bạn VIẾT BẰNG; Framework là thứ DỰNG ỨNG DỤNG TRÊN
  (nó gọi code của bạn); Library là thứ BẠN GỌI khi cần.

## 1. STACK CỦA WEBSITE

- Vue 3 (`<script setup lang="ts">`), TypeScript `strict: true`, Vite, Vue Router 4
- Tailwind CSS + shadcn-vue (thêm bằng CLI vào `src/components/ui/`, nền Reka UI)
- Icon: lucide-vue-next. Toast: Sonner
- Thư viện phụ cho phép: Shiki, VueUse (clipboard, dark mode), Fuse.js, markdown-it hoặc unplugin-vue-markdown
- KHÔNG: Pinia trong website (Pinia chỉ là NỘI DUNG của course Vue), UI library nặng
  (Vuetify, Element Plus...), thư viện khác khi chưa hỏi.
- KHÔNG lưu tiến độ học. Chỉ được lưu duy nhất theme sáng/tối (VueUse useDark, bọc try/catch).
- Luôn dùng bản stable mới nhất và TRA TÀI LIỆU CHÍNH THỨC trước khi viết cú pháp
  (đặc biệt Zod, Tailwind, shadcn-vue, Pinia). Ghi phiên bản vào PROGRESS.md.
- Dùng component shadcn có sẵn trước khi tự viết. Tự viết chỉ phần đặc thù:
  LessonLayout, CodeBlock, Quiz, SyntaxBreakdown, CheatsheetCard, Sidebar, DocsReference.

## 2. CẤU TRÚC THƯ MỤC

```
src/
├─ components/ui/       (shadcn-vue, do CLI sinh)
├─ components/          (CodeBlock, LessonLayout, Quiz, SyntaxBreakdown, CheatsheetCard, Sidebar, DocsReference)
├─ composables/
├─ content/
│  ├─ tracks.ts                       (track → category → danh sách course)
│  └─ <track>/<category>/<course>/
│     ├─ meta.ts                      (tên, mô tả, icon, danh sách Part: id, title, level, description — KHÔNG có mảng lessons)
│     ├─ cheatsheet.ts
│     └─ lessons/NN-ten-bai.md        (frontmatter: title, level, part, order, goals, quiz, docs; slug = tên file bỏ .md)
├─ views/               (Home, TrackHome, CourseHome, Lesson, Cheatsheet, Playground)
├─ router/              (route: /:track/:category/:course/:lesson)
├─ api/ schemas/        (chỉ cho Playground demo)
└─ styles/tokens.css    (design tokens, MỘT file duy nhất)
```

Ví dụ: src/content/frontend/libraries/axios-zod/lessons/01-intro.md

- Nội dung tách khỏi giao diện. Mỗi course lazy-load bằng `import()`.
- Danh sách bài của mỗi course tự sinh từ `lessons/*.md` (chỉ parse frontmatter: `title`, `level`, `part`, `order`). Slug = tên file bỏ đuôi `.md`. Bài gom theo `part` khớp `title` của Part trong `meta.ts`, sắp theo `order`. Bài `level: advanced` vào Part Nâng cao.
- Thêm bài mới chỉ cần tạo file `.md`, KHÔNG sửa `meta.ts`.
- Thêm course/track mới = thêm thư mục content + đăng ký trong tracks.ts và meta.ts (thông tin course và các Part), KHÔNG sửa khung.
- Mỗi course chia thành các **Part** (ví dụ course Vue: Cơ bản, Vue Router, Pinia, Nâng cao).
- Mỗi course có Part cuối tên **"Nâng cao"** (xem mục 6).

## 3. DESIGN (tham chiếu: Stripe Docs, Vercel, Scalar)

Cảm giác mong muốn: hiện đại, tối giản, sắc nét, đọc lâu không mỏi, content-first.

**Lấy gì từ đâu**

- **Stripe Docs**: bố cục 3 cột, typography tinh tế, khoảng trắng rộng rãi, callout gọn,
  bảng và code block trình bày sạch, cảm giác "chỉn chu".
- **Vercel (Geist)**: bảng màu đơn sắc (đen/trắng/xám), viền hairline 1px thay cho shadow,
  khoảng cách chặt và đều, dark mode đẹp, font Geist.

**Bố cục**

- Navbar cao 56px, sticky, nền mờ (backdrop-blur) + viền dưới hairline: logo, link, ô tìm kiếm Ctrl+K, nút theme.
- Sidebar trái 260px (Track → Category nhãn nhỏ viết hoa → Course → Part → Lesson).
  Part "Nâng cao" thu gọn mặc định + badge "Nâng cao". Bài đang xem: nền nhạt + vạch trái màu accent.
- Nội dung giữa tối đa 720px. Mục lục phải 200px ("Trên trang này", highlight heading đang cuộn).
- Cuối bài: thẻ "Đối chiếu tài liệu chính chủ" và hai nút "← Bài trước" / "Bài tiếp theo →".
- Mobile: sidebar thành Sheet, mục lục ẩn, code block cuộn ngang.

**Design tokens** (khai báo CSS variables trong styles/tokens.css, MỘT nơi duy nhất)

- Light: nền #FFFFFF, nền phụ #FAFAFA, viền #EAEAEA, chữ chính #0A0A0A, chữ phụ #666666
- Dark: nền #0A0A0A, nền phụ #111111, viền #262626, chữ chính #EDEDED, chữ phụ #A1A1A1
- Accent duy nhất: indigo #4F46E5 (light) / #818CF8 (dark). Dùng tiết kiệm: link, vạch active, nút chính.
- Ngữ nghĩa cho callout: info #2563EB, warning #D97706, error #DC2626, success #16A34A
  (callout: nền rất nhạt + vạch trái 3px + icon, kiểu Stripe).
- Font: Geist Sans (nội dung/UI), Geist Mono (code); fallback Inter, system-ui, ui-monospace.
  Cỡ chữ 16px, line-height 1.7; H1 36px, H2 26px, H3 20px, letter-spacing hơi âm ở tiêu đề.
- Bo góc: 8px (thẻ, code block), 6px (nút, input). Spacing bội số của 4px.
- Hầu như không dùng shadow; chỉ dùng cho phần tử nổi (modal Ctrl+K, dropdown).
- Code block: nền tối mềm cả hai theme (#0F0F10), viền hairline, thanh tiêu đề nhỏ có tên ngôn ngữ
  và nút Copy; highlight bằng Shiki. Placeholder `<...>` ở Lớp 1 tô màu riêng để nổi bật.
- Chuyển động: 150ms ease, chỉ cho hover/focus/mở-đóng. Không animation lòe loẹt.
- Bắt buộc: tương phản AA, focus ring rõ, điều hướng bàn phím, tôn trọng prefers-reduced-motion.
- Nút Copy đổi sang "Đã copy!" kèm icon check trong ~1.5 giây.

**Trang cần có**: Home (hero gọn, lộ trình gợi ý, 3 khối Category với thẻ Course), TrackHome,
CourseHome (mô tả + danh sách bài theo Part), Lesson, Cheatsheet, Playground. Tìm kiếm Ctrl+K
(Command + Fuse.js) xuyên mọi course. Lộ trình gợi ý Languages → Frameworks → Libraries
(nhãn "Học trước/Học sau"), thứ tự course: JavaScript → TypeScript → Vue → Tailwind → Axios + Zod.

## 4. KHUÔN BÀI HỌC (bắt buộc, đúng thứ tự, áp dụng cho CẢ bài cơ bản và nâng cao)

1. **Mục tiêu**: 2-3 gạch đầu dòng, mỗi dòng bắt đầu bằng động từ
   (Hiểu.../Biết.../Tự viết được...), nói rõ học xong làm được gì.
2. **Giải thích**: tối thiểu 3 đoạn, có 1 ví von đời thường, nói VÌ SAO cần cái này.
3. **Cú pháp**: lặp lại khuôn 3 LỚP (mục 5) cho MỖI API/hàm/khái niệm mới.
4. **Lỗi thường gặp**: tối thiểu 3 lỗi, mỗi lỗi có code Sai và code Đúng + 1 câu giải thích vì sao.
5. **Quiz**: 3 câu trắc nghiệm, có giải thích đáp án (trong frontmatter). Chấm tại chỗ, không lưu điểm.
6. **Tóm tắt** 3-5 ý chính.
7. **Đối chiếu tài liệu chính chủ** (MỤC CUỐI CÙNG, bắt buộc): xem mục 7.

## 5. KHUÔN GIẢI THÍCH CÚ PHÁP: 3 LỚP (quy tắc quan trọng nhất)

Trước khi cho code thật, MỖI API/hàm/khái niệm mới phải đi đủ 3 lớp, theo thứ tự
**tổng quát → giải phẫu → ví dụ đơn giản → ví dụ thực tế**:

| Lớp | Là gì | Mục đích |
| --- | --- | --- |
| 1. Cú pháp tổng quát (template) | Khung code với chỗ trống đặt tên rõ, dạng `<placeholderName>`, CHƯA dùng dữ liệu thật | Thấy "hình dạng" của câu lệnh |
| 2. Giải phẫu từng phần | Bảng `Phần \| Ý nghĩa \| Bắt buộc/Tuỳ chọn \| Kiểu` | Hiểu từng mảnh |
| 3. Ví dụ cụ thể | Điền chỗ trống bằng dữ liệu thật: ví dụ tối thiểu → ví dụ thực tế (domain User/Post/Todo) | Thấy cách dùng thực tế |

Với dòng code dài, có generic hoặc nhiều tham số: thêm sơ đồ **"Đọc từ trái sang phải"**
(dùng │ └─, mỗi token một dòng chú thích).

### Quy ước ngôn ngữ trong code

- Mọi code (tên biến, hàm, kiểu, key, URL, chuỗi demo) viết bằng TIẾNG ANH.
- Placeholder ở Lớp 1 viết bằng tiếng Anh, camelCase, trong dấu `<...>`:
  `<instanceName>`, `<baseUrl>`, `<timeoutMs>`, `<DataType>`, `<headerName>`, `<headerValue>`.
- Khi dòng code có generic (`axios.get<...>`), viết placeholder kiểu là `<DataType>` bên trong
  dấu generic và ghi chú ngay bên dưới: "`<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User[]`".
- Bảng giải phẫu: cột "Phần" dùng đúng tên placeholder tiếng Anh; các cột còn lại viết tiếng Việt.
- Sơ đồ "Đọc từ trái sang phải": code giữ tiếng Anh, chú thích bên cạnh bằng tiếng Việt.
- Comment trong code: tiếng Việt, ngắn gọn.
- Thuật ngữ kỹ thuật (generic, interceptor, destructuring...) giữ nguyên tiếng Anh,
  giải thích nghĩa bằng tiếng Việt ở lần đầu xuất hiện.

### Ví dụ chuẩn (bám đúng hình thức này)

**1. Cú pháp tổng quát**

```ts
const <instanceName> = axios.create({
  baseURL: '<baseUrl>',
  timeout: <timeoutMs>,
  headers: { '<headerName>': '<headerValue>' },
})
```

**2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<instanceName>` | Tên bạn đặt cho instance, dùng để gọi API ở mọi nơi | Có | tên biến |
| `<baseUrl>` | Phần đầu chung của mọi URL, các request sau chỉ cần viết đường dẫn ngắn | Nên có | `string` |
| `<timeoutMs>` | Quá thời gian này thì huỷ và báo lỗi | Nên có | `number` (ms) |
| `<headerName>` / `<headerValue>` | Header gửi kèm mọi request | Tuỳ chọn | `string` |

**3. Ví dụ cụ thể**

```ts
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 giây
})
api.get('/users') // thực chất gọi https://jsonplaceholder.typicode.com/users
```

**Đọc từ trái sang phải**

```
axios.get<User[]>('/users', { params: { page: 1 } })
│     │   │       │         └─ tuỳ chọn: params, headers, timeout...
│     │   │       └─ đường dẫn (ghép với baseURL)
│     │   └─ kiểu dữ liệu TS kỳ vọng trả về
│     └─ phương thức HTTP
└─ thư viện
```

Quy tắc đi kèm: mọi ký hiệu lạ (`<T>`, `?`, `!`, `as const`, `typeof`, `v-model`, `$`...)
phải được giải thích ở lần đầu xuất hiện. Không được nhảy thẳng vào ví dụ phức tạp.
Course không phải TS (JS, Tailwind, Vue template) vẫn dùng đủ 3 lớp, thay "kiểu" bằng
"giá trị cho phép" khi phù hợp (ví dụ class Tailwind, directive Vue).

## 6. PHÂN CHIA CƠ BẢN / NÂNG CAO

- **Cơ bản** (`level: core`): chỉ phần dùng hằng ngày, đủ để làm dự án thật. Học theo thứ tự.
- **Nâng cao** (`level: advanced`): Part cuối của mỗi course, ít dùng nhưng đáng biết.
  Vẫn dùng ĐỦ khuôn bài (mục 4, 5, 7), chỉ khác là nằm riêng, có badge, mở đầu bằng dòng
  "Bài này tuỳ chọn, học khi đã vững phần Cơ bản".
- Không trộn kiến thức nâng cao vào bài cơ bản. Bài cơ bản gặp khái niệm nâng cao thì
  chỉ ghi 1 dòng "xem thêm: <link nội bộ tới bài nâng cao>".
- Meta mỗi bài khai báo `level`, sidebar tự nhóm theo Part và level.

## 7. QUY TẮC NỘI DUNG VÀ TÀI LIỆU CHÍNH CHỦ

- Câu ngắn, từ đơn giản, NHƯNG không bỏ bước. Thà dài mà rõ còn hơn ngắn mà thiếu.
  "Dễ hiểu" là về cách diễn đạt, không phải độ dài.
- Bám tài liệu gốc về độ chính xác (cú pháp, tên hàm, hành vi). Diễn đạt lại bằng lời riêng,
  KHÔNG chép hay dịch sát từng câu (tránh vi phạm bản quyền, giữ giọng văn thống nhất).
- Trước khi viết mỗi bài: liệt kê ý chính của tài liệu gốc, đánh dấu [dùng hằng ngày]/[ít dùng].
  Bài Cơ bản chỉ dạy nhóm [dùng hằng ngày]; nhóm [ít dùng] đưa vào bài Nâng cao hoặc phần đối chiếu.
- Giữ lại cảnh báo/lưu ý quan trọng của tài liệu gốc (diễn đạt lại).
- Không chắc điều gì thì ghi "cần kiểm tra lại", không tự bịa.

### Mục cuối bài: "Đối chiếu tài liệu chính chủ" (bắt buộc ở MỌI bài)

- Là mục cuối cùng của bài. Mục đích: người học đối chiếu nội dung bài với tài liệu gốc.
- Khai báo trong frontmatter dạng danh sách `docs:` (mỗi phần tử gồm `label` và `url`);
  giao diện hiển thị thành thẻ "Đối chiếu tài liệu chính chủ" ở cuối bài.
- Trong thân bài, mục này liệt kê mỗi link kèm 1 dòng nói trang đó đối chiếu với phần nào của bài.
- Tối thiểu 1 link, nên 2-4 link, trỏ đúng trang docs của chủ đề bài (không chỉ trang chủ, nếu có trang cụ thể).
- Nguồn chính chủ theo course:

  | Course | Nguồn |
  | --- | --- |
  | Axios | axios-http.com |
  | Zod | zod.dev |
  | Vue | vuejs.org |
  | Vue Router | router.vuejs.org |
  | Pinia | pinia.vuejs.org |
  | Tailwind CSS | tailwindcss.com/docs |
  | TypeScript | typescriptlang.org/docs |
  | JavaScript | developer.mozilla.org (MDN) |

- CHỈ dùng URL đã được cung cấp hoặc đã thực sự đọc được. KHÔNG tự đoán đường dẫn.
  Không chắc URL con thì dùng link trang chủ docs của thư viện và ghi "cần kiểm tra lại".
- Có thể kèm 1 dòng "Bài tiếp theo" và (nếu có) link nội bộ tới bài Nâng cao liên quan.

## 8. QUY TẮC CODE MẪU

- TS strict, không `any`, đặt tên rõ nghĩa bằng tiếng Anh. (Course JS: JS thuần, ES modules.)
- Mỗi snippet tối đa ~25 dòng, chạy được, đúng cú pháp phiên bản đã cài.
- Nhất quán một domain: User / Post / Todo. API demo: JSONPlaceholder hoặc DummyJSON.
- Luôn xử lý loading / error / empty state trong UI demo.
- Schema tách khỏi component, service tách khỏi component.
- Vue: dùng Composition API + `<script setup lang="ts">`, không dạy Options API ở phần Cơ bản.
- Tailwind: dùng cú pháp đúng phiên bản đã cài (v3 và v4 khác nhau), kiểm tra tài liệu trước khi viết.

## 9. QUY TRÌNH LÀM VIỆC (quan trọng)

- MỘT lượt MỘT bài (hoặc một component). Không gen nhiều bài trong một lượt.
- Chỉ sửa/tạo file được chỉ định. Không quét cả repo khi không cần.
- Bài mẫu chuẩn (làm khuôn): `src/content/frontend/libraries/axios-zod/lessons/01-intro.md`.
  Bài mới phải có độ dài và độ sâu tương đương bài mẫu.
- Trước khi kết thúc mỗi bài: tự đối chiếu mục 4, 5, 7 (đặc biệt mục "Đối chiếu tài liệu chính chủ"),
  mục nào thiếu thì bổ sung ngay, không hỏi lại.
- Sửa bài cụt: chỉ bổ sung đúng mục thiếu theo khuôn, không viết lại cả bài.
- SAU MỖI BÀI: tick ROADMAP.md, cập nhật PROGRESS.md, commit. Làm ngay, đừng đợi cuối phiên.
  (PROGRESS.md là nhật ký công việc của DỰ ÁN, không liên quan tính năng của website.)
- Lỗi lặp lại ở nhiều bài → sửa quy ước trong file này, không sửa từng bài.
- Làm từng course một, theo thứ tự trong ROADMAP. Chưa xong course trước thì không sang course sau.
- Khi sắp hết token: dừng ở ranh giới sạch, ghi rõ chỗ dở vào PROGRESS.md, commit.
````

## File: DevAtlas/components.json
````json
{
  "$schema": "https://shadcn-vue.com/schema.json",
  "style": "new-york",
  "typescript": true,
  "tailwind": {
    "config": "",
    "css": "src/styles/tokens.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "composables": "@/composables",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib"
  },
  "iconLibrary": "lucide"
}
````

## File: DevAtlas/index.html
````html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DevAtlas — Học lập trình tiếng Việt</title>
    <meta
      name="description"
      content="Nền tảng học lập trình tiếng Việt theo cấu trúc Track → Category → Course → Lesson. Code tiếng Anh, giải thích tiếng Việt."
    />
    <script>
      try {
        const stored = localStorage.getItem('devatlas-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (stored === 'dark' || ((!stored || stored === 'auto') && prefersDark)) {
          document.documentElement.classList.add('dark');
        }
      } catch {}
    </script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
````

## File: DevAtlas/package.json
````json
{
  "name": "devatlas",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc -b && vite build",
    "preview": "vite preview",
    "type-check": "vue-tsc -b --noEmit"
  },
  "dependencies": {
    "@fontsource-variable/geist": "^5.3.1",
    "@fontsource-variable/geist-mono": "^5.3.1",
    "@lucide/vue": "^1.94.0",
    "@tailwindcss/vite": "^4.3.5",
    "@vueuse/core": "^15.1.0",
    "class-variance-authority": "^0.7.1",
    "cn": "^0.5.2",
    "lucide-vue-next": "^1.0.0",
    "markdown-it": "^15.1.1",
    "reka-ui": "^2.12.0",
    "shiki": "^4.6.1",
    "tailwindcss": "^4.3.5",
    "vue": "^3.5.48",
    "vue-router": "^4.6.5",
    "vue-sonner": "^2.1.0"
  },
  "devDependencies": {
    "@types/markdown-it": "^14.2.0",
    "@types/node": "^26.6.12",
    "@vitejs/plugin-vue": "^6.1.2",
    "@vue/tsconfig": "^0.9.1",
    "typescript": "^6.0.3",
    "vite": "^8.4.4",
    "vue-tsc": "^3.4.3"
  }
}
````

## File: DevAtlas/PROGRESS.md
````markdown
# NHẬT KÝ CÔNG VIỆC DỰ ÁN

(Đây là ghi chú để đổi chat/account vẫn làm tiếp được. Không phải tính năng của website.)

## Phiên bản đã cài

- Node.js: `v24.21.0`, npm: `11.19.0` (máy hiện chưa cài `pnpm`, dùng `npm.cmd` / `npx.cmd`)
- `vue`: `^3.5.48`
- `vue-router`: `^4.6.5` (giữ Vue Router 4 theo AGENT.md)
- `vite`: `^8.4.4`, `@vitejs/plugin-vue`: `^6.1.2`
- `typescript`: `^6.0.3`, `vue-tsc`: `^3.4.3`, `@vue/tsconfig`: `^0.9.1`, `@types/node`: `^26.6.12`
- `tailwindcss`: `^4.3.5`, `@tailwindcss/vite`: `^4.3.5` (CSS-first config, `@custom-variant dark`)
- `shadcn-vue` CLI: `2.9.0` (cài 14 component: `button`, `tabs`, `accordion`, `alert`, `command`, `tooltip`, `sonner`, `sheet`, `table`, `radio-group`, `card`, `scroll-area`, `collapsible`, `badge` + phụ thuộc `dialog`)
- `reka-ui`: `^2.12.0`, `vue-sonner`: `^2.1.0`, `cn`: `^0.5.2`, `class-variance-authority`: `^0.7.1`
- `@lucide/vue`: `^1.94.0` (CLI shadcn-vue@2.9.0 tự cài và import gói này; `lucide-vue-next@^1.0.0` đã deprecated)
- `@vueuse/core`: `^15.1.0`
- `@fontsource-variable/geist`: `^5.3.1` (có subset `vietnamese`)
- `@fontsource-variable/geist-mono`: `^5.3.1` (có subset `vietnamese`)
- `shiki`: `^4.6.1` (fine-grained bundle: `shiki/core` + `shiki/engine/javascript`, theme `github-dark-default`, 9 ngôn ngữ web)
- `markdown-it`: `^15.1.1`, `@types/markdown-it`: `^14.2.0`

*(Chưa cài `axios`, `zod`, `pinia`, `fuse.js` — sẽ cài đúng giai đoạn cần dùng.)*

## Đã xong

- **Khởi tạo tài liệu dự án** (`dad3f42`): `AGENT.md`, `ROADMAP.md`, `PROGRESS.md`, `README.md`, `.gitignore`.
- **Bài mẫu chuẩn (nội dung `.md`)** (`6f6e3ee`):
  - `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` — đủ 7 mục theo khuôn AGENT.md mục 4, 5, 7 (3 mục tiêu, giải thích có ví von đời thường + bảng so sánh + cài đặt, 2 mục cú pháp 3 lớp + sơ đồ đọc từ trái sang phải, 4 lỗi thường gặp, 3 câu Quiz trong frontmatter, tóm tắt, 3 link Đối chiếu tài liệu chính chủ).
- **Giai đoạn 1: Dựng khung dự án** (`cfa3515`, checkpoint `fecd889`):
  - Vite + Vue 3 + TypeScript `strict: true`, Tailwind CSS v4, font Geist Sans/Mono, 14 component `shadcn-vue`, `src/styles/tokens.css`, `useTheme.ts`, `tracks.ts`, 3 `meta.ts` mẫu (`javascript`, `vue`, `axios-zod`), `useContent.ts`, router, Navbar/Sidebar/SearchCommand, `Home`/`TrackHome`/`CourseHome`.
- **Giai đoạn 2: Component đặc thù & pipeline render `.md`**:
  - `src/types/content.ts`: bổ sung types (`DocLink`, `QuizItem`, `LessonFrontmatter`, `TocItem`, `BreakdownRow`, `LessonBlock`, `LoadedLesson`).
  - `src/lib/frontmatter.ts`: parser YAML frontmatter thuần TypeScript (không thêm thư viện ngoài danh sách cho phép), hỗ trợ CRLF/LF, inline array, block list scalar/object.
  - `src/lib/slugify.ts`: tạo slug anchor tiếng Việt không trùng lặp cho heading `h2`/`h3`.
  - `src/lib/shiki.ts`: singleton Shiki fine-grained bundle (`shiki/core` + `createJavaScriptRegexEngine`, không có WASM, không kéo 200+ ngôn ngữ thừa), theme `github-dark-default`, hỗ trợ sentinel tô màu riêng placeholder `<placeholderName>` ở Lớp 1 (kể cả `axios.get<<DataType>>`) mà không ảnh hưởng generic thật (`<User[]>`).
  - `src/lib/markdown.ts`: parse `.md` bằng `markdown-it` (`html: false`) thành chuỗi `LessonBlock` có kiểu (`heading`, `code`, `breakdown`, `table`, `callout`, `quiz-slot`, `html`), tự trích TOC `h2`/`h3`, mở link ngoài ở tab mới an toàn.
  - `src/composables/useLessons.ts`: lazy-load `src/content/*/*/*/lessons/*.md` bằng `import.meta.glob(..., { query: '?raw', import: 'default' })` kèm cache bộ nhớ.
  - `src/components/CodeBlock.vue`: nền `#0F0F10` cả 2 theme, thanh tiêu đề ngôn ngữ + badge `Template` cho Lớp 1, nút Copy bằng `@vueuse/core` `useClipboard` đổi sang `"Đã copy!"` + icon Check trong 1.5s, cuộn ngang trên mobile, hỗ trợ chế độ sơ đồ `Sơ đồ`.
  - `src/components/SyntaxBreakdown.vue`: dùng shadcn `Table` cho bảng giải phẫu Lớp 2 (`Phần | Ý nghĩa | Bắt buộc? | Kiểu`), hỗ trợ kèm sơ đồ "Đọc từ trái sang phải".
  - `src/components/Quiz.vue`: dùng shadcn `Card`, `RadioGroup`, `Button`, `Alert`, `Badge`; chấm tại chỗ kèm giải thích và nút "Làm lại". **Không lưu điểm/trạng thái**.
  - `src/components/DocsReference.vue`: dùng shadcn `Card` hiển thị thẻ "Đối chiếu tài liệu chính chủ" từ frontmatter `docs`.
  - `src/components/LessonLayout.vue`: bố cục 3 cột cho bài học (content max 720px + TOC phải 200px sticky có `IntersectionObserver` scroll-spy + slot breadcrumb/docs + điều hướng "← Bài trước" / "Bài tiếp theo →").
  - `src/views/Lesson.vue`: kết nối pipeline render thật bài mẫu `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` (fallback thông báo sạch cho bài chưa viết `.md`).
  - `src/styles/tokens.css`: bổ sung styling thống nhất cho `.lesson-prose`, `.lesson-callout`, `.code-block-body` và `.code-placeholder`.
  - `src/views/Home.vue` & `src/content/frontend/libraries/axios-zod/meta.ts`: cập nhật nhãn dẫn tới bài mẫu `01-intro`.
  - **Kiểm thử**:
    - `vue-tsc -b && vite build`: pass sạch, 0 lỗi TS, 0 cảnh báo Vite (`01-intro` tách riêng chunk `4.60 kB` gzip; các grammar Shiki split gọn).
    - Script kiểm tra parser qua Vite SSR (`parseLessonMarkdown` + `highlightCode`) trên `01-intro.md`: parse đúng frontmatter (3 goals, 3 docs, 3 quiz), 17 mục TOC tiếng Việt, 12 code block (đúng 2 block `template=true`, 1 block `diagram=true`), 7/7 placeholder Lớp 1 được bọc `.code-placeholder`, code generic thật `<User[]>` không bị đánh dấu nhầm, 2 bảng `SyntaxBreakdown`, 1 bảng so sánh, 3 callout, 1 `quiz-slot`.
    - Probe HTTP server phục vụ `dist/` tại `/frontend/libraries/axios-zod/01-intro`: trả `200 OK`.

- **Giai đoạn 3 — Course `vue` / Part A: Vue cơ bản**:
  - `src/content/frontend/frameworks/vue/lessons/01-intro-setup.md` (`b680fac`) — đủ 7 mục theo khuôn, 4 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/02-template-syntax.md` (`8653c3c`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/03-reactivity.md` (`a9eb1ce`) — đủ 7 mục theo khuôn, link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/04-computed-watch.md` (`3690ac3`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/05-conditional-list.md` (`b452ec8`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/06-events-forms.md` (`914c62d`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/07-components-props-emit.md` (`43a9ac8`) — đủ 7 mục theo khuôn, 3 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/08-slots.md` (`f457a31`) — đủ 7 mục theo khuôn, 1 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/09-lifecycle.md` (`748079b`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/10-composables.md` (`f3c46ac`) — đủ 7 mục theo khuôn, link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/11-provide-inject.md` (`d203ee7`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/12-typing-vue-ts.md` (`67f45ae`) — đủ 7 mục theo khuôn, hoàn tất **12/12 bài Part A: Vue cơ bản**.
  - `src/content/frontend/frameworks/vue/lessons/13-router-setup.md` (`6243193`) — đủ 7 mục theo khuôn, 2 link `router.vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/14-dynamic-routes.md` (`085e16f`) — đủ 7 mục theo khuôn, 2 link `router.vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/15-nested-routes.md` — đủ 7 mục theo khuôn (288 dòng, ví von búp bê Nga, bảng so sánh Flat vs Nested, 2 mục cú pháp 3 lớp: `children` + `<RouterView />` lồng nhau + sơ đồ đọc từ trái sang phải, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `router.vuejs.org`). Verified qua Vite SSR parser.

## Đang làm

- Đã hoàn tất 5 bài trong lượt này (`11` → `15`). Tổng tiến độ course `vue`: **12/12 Part A (Vue cơ bản)** + **3/6 Part B (Vue Router)** = **15/30 bài**.

## Bước tiếp theo

- **Giai đoạn 3 (tiếp tục Vue / Part B: Vue Router)**: `16-navigation` (`RouterLink`, `useRouter`), `17-navigation-guards`, `18-lazy-loading-routes`.
- Danh sách bài không còn gõ tay trong `meta.ts`. `loadCourseMeta` đọc `lessons/*.md` (chỉ frontmatter) và điền `parts[].lessons`. Thêm bài mới chỉ cần tạo file `.md`, không sửa `meta.ts`.
  - Lưu ý: khi chuyển sang Giai đoạn 3 các course khác, nhớ đồng bộ thứ tự `ROADMAP.md` (`axios-zod` từ `02-http-methods` → `javascript` → `typescript` → `vue` → `tailwindcss`). Frontmatter `part` của bài phải khớp `title` Part trong `meta.ts`.
- **Cải tiến nhỏ cần duyệt cho `src/lib/shiki.ts`**: ở bài `vue/01-intro-setup.md`, code block Lớp 1 ngôn ngữ `vue` có các thẻ thật `<template>`, `<h1>` hiện cũng khớp regex `/<([a-zA-Z][a-zA-Z0-9]*)>/g` của `preparePlaceholders()`. Chưa sửa vì quy tắc lượt này chỉ tạo/sửa file bài đang làm — có thể bổ sung danh sách bỏ qua thẻ HTML/Vue ở lượt bảo trì riêng.
- **Giai đoạn 4**: `Cheatsheet` (`CheatsheetCard.vue` + `cheatsheet.ts`), `Playground` (Axios + Zod gọi API thật), tìm kiếm `Fuse.js` xuyên nội dung bài, và deploy Vercel.

## Quyết định / lưu ý phát sinh

- **Shiki fine-grained bundle**: chuyển từ `import { createHighlighter } from 'shiki'` sang `shiki/core` + `shiki/engine/javascript` + import động riêng từng grammar (`typescript`, `tsx`, `javascript`, `jsx`, `vue`, `html`, `css`, `json`, `bash`) và theme `github-dark-default`. Loại bỏ hoàn toàn WASM chunk và 200+ ngôn ngữ thừa.
- **Không dùng thư viện ngoài danh sách cho phép**: frontmatter parser viết tay gọn nhẹ trong `src/lib/frontmatter.ts` thay vì cài `gray-matter`/`js-yaml`.
- **Icon package**: giữ nhất quán `@lucide/vue` (được `shadcn-vue@2.9.0` sử dụng). Chưa gỡ `lucide-vue-next` khỏi `package.json` cho đến khi bạn xác nhận.
- **PowerShell**: chạy `npm.cmd` / `npx.cmd` do execution policy chặn `npm.ps1`.
- **Commit `.git` / mạng trong sandbox**: chạy `npm.cmd install` và `git commit` ngoài sandbox.
````

## File: DevAtlas/README.md
````markdown
# Nền tảng học tập lập trình (tiếng Việt): Sổ tay prompt

File này là **sổ tay prompt** để điều khiển AI (Antigravity, AGENT Code, Cursor...) làm việc trên dự án.
Copy prompt cần dùng, thay phần trong `[ngoặc vuông]`, rồi dán vào AI.

> Nguyên tắc vàng: **Repo là bộ nhớ, không phải chat.** Mọi quy ước nằm trong file, nên đổi chat hay đổi account chỉ cần bảo AI đọc lại các file đó.

---

## 0. Tổng quan nhanh

**Dự án:** web học tập (không phải project thực hành), deploy Vercel, 1 project duy nhất.
Không đăng nhập, không theo dõi tiến độ học.

**Cấu trúc nội dung 4 tầng:** `Track → Category → Course → Lesson`

| Tầng | Ví dụ |
| --- | --- |
| Track | Frontend, Backend |
| Category | `languages`, `frameworks`, `libraries` |
| Course | javascript, typescript, vue, tailwindcss, axios-zod |
| Lesson | `01-intro.md`, `02-http-methods.md`... |

**Mẹo phân biệt Category:** Language là thứ bạn *viết bằng*; Framework là thứ *dựng ứng dụng trên* (nó gọi code của bạn); Library là thứ *bạn gọi* khi cần.

**Đường dẫn bài:** `src/content/<track>/<category>/<course>/lessons/NN-ten-bai.md`
**Route:** `/:track/:category/:course/:lesson`

**Thêm bài mới chỉ cần tạo file `.md`, KHÔNG sửa `meta.ts`.** Slug là tên file bỏ đuôi `.md`. Frontmatter `part` phải khớp `title` của Part đã khai trong `meta.ts`. `meta.ts` chỉ giữ tên course và danh sách Part (`id`, `title`, `level`, `description`), không khai từng bài.

**Bộ file ở thư mục gốc (AI phải đọc đầu mỗi phiên):**

| File | Vai trò |
| --- | --- |
| `AGENT.md` | Quy ước cố định: stack, design, khuôn bài, quy tắc nội dung |
| `ROADMAP.md` | Danh sách bài/tính năng, tick `[x]` khi xong |
| `PROGRESS.md` | Nhật ký công việc: đã xong, đang dở, bước tiếp theo |
| `README.md` | Sổ tay prompt này |

**Khuôn bài học (6 mục + mục cuối bắt buộc):** Mục tiêu → Giải thích → Cú pháp (3 lớp) → Lỗi thường gặp → Quiz → Tóm tắt → **Đối chiếu tài liệu chính chủ**.

**Khuôn 3 lớp cho mỗi API/hàm mới:** Cú pháp tổng quát (placeholder) → Giải phẫu (bảng) → Ví dụ tối thiểu → Ví dụ thực tế.

**Quy ước ngôn ngữ:** code (tên biến, placeholder, chuỗi demo) viết tiếng Anh; giải thích và comment viết tiếng Việt.

---

## 1. Lộ trình làm việc (thứ tự khuyến nghị)

| Giai đoạn | Việc | Prompt ở mục |
| --- | --- | --- |
| 0 | Tạo `AGENT.md`, `ROADMAP.md`, `PROGRESS.md` | 2.1 |
| 1 | Dựng khung (layout, router, tokens, sidebar) | 2.2 |
| 2 | Component đặc thù + pipeline render + bài mẫu | 2.3 |
| 3 | Viết từng bài, từng course một | 4 |
| 4 | Cheatsheet, Playground, tìm kiếm Ctrl+K, deploy | 5 |
| Về sau | Thêm course, thêm Backend, nâng cấp phiên bản | 6, 7, 8 |

---

## 2. Khởi động dự án

### 2.1. Giai đoạn 0: Tạo 3 file quy ước

> Chỉ dùng khi repo còn trống và bạn có sẵn nội dung `AGENT.md`, `ROADMAP.md`, `PROGRESS.md`.

```
Bạn là Senior Frontend Engineer kiêm người hướng dẫn kỹ thuật.
Tôi xây dựng web học tập lập trình tiếng Việt, cấu trúc Track → Category → Course → Lesson.
Category gồm Programming Languages (JS, TS), Frameworks (Vue + Router + Pinia),
Libraries & Tools (Tailwind, Axios + Zod). Mỗi course có Part Nâng cao riêng.
Code trong bài viết bằng tiếng Anh, giải thích bằng tiếng Việt.
Website KHÔNG có tracking tiến độ học, KHÔNG đăng nhập.
Mỗi bài có mục cuối "Đối chiếu tài liệu chính chủ".
Giao diện tham chiếu Stripe Docs, Vercel (Geist), Scalar (xem AGENT.md mục 3).
Làm theo các giai đoạn, DỪNG ở cuối mỗi giai đoạn để tôi duyệt.

GIAI ĐOẠN 0: Tạo AGENT.md, ROADMAP.md, PROGRESS.md ở thư mục gốc với nội dung tôi dán
bên dưới (nguyên văn, không sửa). Nếu thấy mâu thuẫn hay chỗ không hợp lý, báo tôi,
đừng tự sửa.
[DÁN NỘI DUNG 3 FILE VÀO ĐÂY]
```

### 2.2. Giai đoạn 1: Dựng khung

```
Đọc AGENT.md, ROADMAP.md, PROGRESS.md.

GIAI ĐOẠN 1: Dựng khung (một lượt riêng).
Theo AGENT.md mục 1-3: Vite + Vue 3 + TS strict, Tailwind, shadcn-vue
(chỉ add: button, tabs, accordion, alert, command, tooltip, sonner, sheet,
table, radio-group, card, scroll-area, collapsible, badge).
Router /:track/:category/:course/:lesson; tracks.ts và meta.ts mẫu phải có đủ 3 category
(languages, frameworks, libraries), mỗi category 1 course giả (có Part Cơ bản và Part Nâng cao)
để kiểm thử sidebar và trang chủ. Category rỗng thì ẩn.
tokens.css theo đúng token ở mục 3, font Geist, dark mode, layout 3 cột,
trang Home/TrackHome/CourseHome. Không làm bất kỳ tính năng tracking tiến độ nào.
Chưa viết nội dung bài. Tra tài liệu chính thức để cài đúng phiên bản.
Cuối giai đoạn: build, sửa lỗi TS, cập nhật PROGRESS.md (ghi phiên bản đã cài), commit. Rồi dừng.
```

### 2.3. Giai đoạn 2: Component đặc thù + bài mẫu

```
Đọc AGENT.md, PROGRESS.md, ROADMAP.md.

GIAI ĐOẠN 2: Làm các component đặc thù: CodeBlock, Quiz, SyntaxBreakdown, LessonLayout,
DocsReference, cùng pipeline render .md (frontmatter, mục mục lục phải, Shiki,
thẻ DocsReference đọc từ frontmatter `docs`).
Sau đó tạo bài mẫu src/content/frontend/libraries/axios-zod/lessons/01-intro.md
theo đúng khuôn trong AGENT.md mục 4, 5, 7 (hoặc dùng nội dung bài mẫu tôi dán bên dưới).
Dùng component shadcn có sẵn trước khi tự viết. Không dùng thư viện ngoài danh sách cho phép.
Cuối giai đoạn: chạy build, mở thử bài mẫu, sửa lỗi, cập nhật PROGRESS.md, commit. Rồi dừng.
[DÁN BÀI MẪU Ở ĐÂY NẾU CÓ]
```

---

## 3. Prompt dùng mỗi phiên

### 3.1. Mở phiên (mỗi lần đổi chat/account)

```
Đọc AGENT.md, PROGRESS.md, ROADMAP.md ở thư mục gốc.
Tóm tắt trong 5 dòng dự án đang ở đâu, rồi làm bước tiếp theo trong PROGRESS.md.
Chỉ sửa file liên quan. Sau mỗi bài: tick ROADMAP, cập nhật PROGRESS, commit.
Sắp hết token thì dừng ở ranh giới sạch và ghi rõ chỗ dở vào PROGRESS.md.
```

### 3.2. Kiểm tra AI đã hiểu dự án chưa

```
Không viết code. Trả lời ngắn: (1) cấu trúc 4 tầng của dự án, (2) khuôn bài học gồm
những mục nào, (3) khuôn 3 lớp là gì, (4) bài mẫu chuẩn nằm ở đâu, (5) việc nào nên làm tiếp.
```

### 3.3. Sắp hết token / kết thúc phiên

```
Dừng ở ranh giới sạch. Cập nhật PROGRESS.md: đã xong gì, đang dở chỗ nào (nêu đường dẫn
file và mục còn thiếu), bước tiếp theo. Tick ROADMAP.md các bài đã xong. Rồi commit.
```

### 3.4. Khi AI quên quy ước giữa chừng

```
Dừng lại. Đọc lại AGENT.md mục [số mục] và ROADMAP.md. Chỉ ra chỗ bạn vừa làm sai so với
quy ước, rồi sửa đúng chỗ đó. Không viết lại phần khác.
```

---

## 4. Viết bài (Giai đoạn 3)

> Quy tắc: **một lượt một bài**. Làm từng course một, theo thứ tự trong `ROADMAP.md`.

### 4.1. Viết một bài Cơ bản

```
Viết bài [course]/[NN-ten-bai] (level: core).
Nguồn chính: [URL docs hoặc dán nội dung trang].
Làm theo AGENT.md mục 4, 5, 7; lấy axios-zod/01-intro.md làm khuôn độ dài và độ sâu.
Mỗi API mới phải đủ 3 lớp: cú pháp tổng quát → giải phẫu → ví dụ đơn giản → ví dụ thực tế.
Code (tên biến, placeholder, chuỗi demo) tiếng Anh; comment và giải thích tiếng Việt.
Trước khi viết: liệt kê ý chính của tài liệu, đánh dấu [dùng hằng ngày]/[ít dùng].
Chỉ dạy nhóm [dùng hằng ngày].
Mục cuối "Đối chiếu tài liệu chính chủ" bắt buộc: khai báo `docs:` trong frontmatter
và liệt kê link trong thân bài, kèm 1 dòng nói link đối chiếu phần nào của bài.
Chỉ dùng URL tôi cung cấp hoặc bạn đã đọc được; không chắc thì dùng trang chủ docs
và ghi "cần kiểm tra lại".
Chỉ tạo file src/content/[track]/[category]/[course]/lessons/[NN-ten-bai].md.
Cuối cùng tự đối chiếu khuôn bài và bổ sung chỗ thiếu. Rồi tick ROADMAP, cập nhật PROGRESS, commit.
```

### 4.2. Viết một bài Nâng cao

```
Viết bài [course]/[NN-adv-ten-bai] (level: advanced).
Dùng đúng khuôn như bài cơ bản (AGENT.md mục 4, 5, 7), mở đầu bằng dòng
"Bài này tuỳ chọn, học khi đã vững phần Cơ bản". Nguồn chính: [URL/nội dung].
Code tiếng Anh, giải thích tiếng Việt. Có đủ mục "Đối chiếu tài liệu chính chủ".
Chỉ tạo file này. Xong thì tick ROADMAP, cập nhật PROGRESS, commit.
```

### 4.3. Viết bài khi AI không mở được link

```
Dưới đây là nội dung trang tài liệu gốc [URL]. Dùng nó làm nguồn chính để viết bài
[course]/[NN-ten-bai] theo AGENT.md. Không chép hay dịch sát; diễn đạt lại bằng lời riêng.
[DÁN NỘI DUNG TRANG]
```

### 4.4. Bổ sung bài bị cụt

```
Bài [đường dẫn] đang thiếu mục [tên mục]. Chỉ bổ sung đúng mục đó theo
AGENT.md mục 4, 5, 7, giữ độ sâu như bài mẫu. Không viết lại phần khác.
```

### 4.5. Rà soát một bài theo khuôn (checklist)

```
Mở bài [đường dẫn]. Đối chiếu với AGENT.md mục 4, 5, 7 và bài mẫu. Trả về checklist:
- Mục tiêu 2-3 dòng bắt đầu bằng động từ?
- Giải thích tối thiểu 3 đoạn, có ví von đời thường, có nói VÌ SAO?
- Mỗi API mới đủ 3 lớp (tổng quát, giải phẫu, ví dụ tối thiểu + thực tế)?
- Có sơ đồ "Đọc từ trái sang phải" cho dòng code dài/generic?
- Lỗi thường gặp tối thiểu 3, mỗi lỗi có code Sai/Đúng + giải thích?
- Quiz 3 câu có giải thích?
- Tóm tắt 3-5 ý?
- Mục cuối "Đối chiếu tài liệu chính chủ" có `docs:` trong frontmatter và link hợp lệ?
- Ký hiệu lạ đã được giải thích lần đầu xuất hiện?
- Code đúng quy ước ngôn ngữ (code tiếng Anh, comment tiếng Việt)?
Chỉ liệt kê mục thiếu, rồi sửa đúng các mục đó.
```

### 4.6. Kiểm tra link tài liệu của một bài

```
Mở bài [đường dẫn]. Với mỗi URL trong `docs:` và mục "Đối chiếu tài liệu chính chủ",
kiểm tra trang còn tồn tại và nội dung bài có khớp trang đó không. Liệt kê link hỏng
hoặc chỗ bài lệch tài liệu, rồi sửa đúng chỗ đó.
```

### 4.7. Kiểm tra code mẫu trong bài chạy được

```
Mở bài [đường dẫn]. Với từng snippet, kiểm tra: đúng cú pháp phiên bản đã cài (xem PROGRESS.md),
không dùng `any`, chạy được. Với snippet cần chạy thử, tạo file tạm ngoài thư mục content,
chạy kiểm tra type (tsc) rồi xoá file tạm. Báo snippet nào sai và sửa đúng chỗ đó.
```

### 4.8. Viết nhiều bài liên tiếp (khi còn nhiều token)

```
Làm lần lượt các bài [NN] đến [MM] của course [course] trong ROADMAP.md.
Mỗi bài làm XONG hoàn toàn (đủ khuôn, tick ROADMAP, cập nhật PROGRESS, commit) rồi mới sang bài kế.
Nếu sắp hết token, dừng sau khi commit bài đang làm và ghi bài kế tiếp vào PROGRESS.md.
Nguồn chính từng bài: [URL docs chung hoặc "tự tra tài liệu chính chủ"].
```

---

## 5. Tính năng còn lại (Giai đoạn 4)

### 5.1. Cheatsheet cho một course

```
Tạo cheatsheet cho course [course] tại src/content/[track]/[category]/[course]/cheatsheet.ts.
Chia nhóm theo chủ đề (ví dụ Axios: Request, Interceptor, Lỗi). Mỗi snippet gồm:
title, description (tiếng Việt, 1 dòng), code (tiếng Anh, tối đa 8 dòng), link nội bộ
tới bài chi tiết. Chỉ lấy nội dung đã có trong các bài đã viết, không thêm kiến thức mới.
Trang Cheatsheet có tab theo course, ô tìm kiếm, nút Copy "Đã copy!". Không sửa file khác.
```

### 5.2. Trang Playground (Axios + Zod)

```
Làm trang Playground: chọn method và endpoint (JSONPlaceholder: /users, /users/1, /posts, /todos),
bấm "Gửi request", hiển thị loading / data / lỗi (mạng, timeout, 4xx, 5xx) và kết quả
validate Zod bằng safeParse (hợp lệ hoặc lỗi theo từng field). Có khối hiển thị code đang chạy
kèm nút Copy. Schema nằm ở src/schemas/, service ở src/api/services/, tách khỏi component.
Dùng đúng cú pháp phiên bản Axios/Zod đã cài (xem PROGRESS.md).
```

### 5.3. Tìm kiếm Ctrl+K

```
Làm tìm kiếm Ctrl+K bằng component Command (shadcn-vue) + Fuse.js, tìm xuyên mọi course.
Nhóm kết quả: Bài học, Cheatsheet, Khoá học. Highlight từ khớp. Chỉ mục (index) sinh từ
meta.ts và frontmatter các bài (title, goals), không tải toàn bộ nội dung bài.
Hỗ trợ bàn phím (↑↓ chọn, Enter mở, Esc đóng). Có trạng thái "Không tìm thấy".
```

### 5.4. Deploy Vercel

```
Chuẩn bị deploy Vercel: kiểm tra `npm run build` sạch lỗi, thêm vercel.json với rewrite
về index.html cho SPA (để reload ở route con không bị 404), kiểm tra route
/:track/:category/:course/:lesson chạy sau build. Cập nhật PROGRESS.md.
Hướng dẫn tôi từng bước kết nối repo GitHub với Vercel.
```

---

## 6. Mở rộng nội dung Frontend

### 6.1. Thêm một course Frontend mới (ví dụ React, Pinia riêng, Vite, Vitest...)

```
Thêm course mới: [tên course] vào Track Frontend, Category [languages | frameworks | libraries].

Bước 1: Hỏi tôi 3 điều nếu chưa rõ: phạm vi (core gồm gì, advanced gồm gì), nguồn tài liệu
chính chủ, tiền đề cần biết trước. Nếu tôi đã nêu đủ thì bỏ qua bước này.
Bước 2: Chỉ thiết kế, CHƯA viết bài. Đề xuất danh sách bài dạng ROADMAP (Part Cơ bản,
Part Nâng cao, mỗi bài 1 dòng kèm ghi chú nội dung chính). Chỉ đưa vào Cơ bản phần dùng
hằng ngày; phần ít dùng đưa vào Nâng cao. Mỗi bài nhỏ vừa một lượt viết.
Bước 3: Sau khi tôi duyệt: (a) thêm mục course vào ROADMAP.md kèm "Nguồn chính chủ",
(b) tạo thư mục src/content/frontend/[category]/[course-id]/ với meta.ts và cheatsheet.ts rỗng,
(c) đăng ký vào tracks.ts, (d) kiểm tra site build được và course hiện đúng ở sidebar/trang chủ.
KHÔNG sửa code khung (layout, router, component). Nếu bắt buộc phải sửa, dừng lại và báo tôi.
Chưa viết nội dung bài. Cập nhật PROGRESS.md, commit.
```

### 6.2. Thêm một Part mới vào course có sẵn

```
Thêm Part "[tên Part]" vào course [course] (vị trí: [trước Part Nâng cao | cuối]).
Đề xuất danh sách bài cho Part này (mỗi bài 1 dòng), chờ tôi duyệt. Sau đó thêm vào
ROADMAP.md và meta.ts của course. Part Nâng cao luôn là Part cuối. Chưa viết nội dung bài.
```

### 6.3. Thêm bài lẻ vào course có sẵn

```
Thêm bài "[tên bài]" vào course [course], Part [tên Part], level [core | advanced],
đặt sau bài [NN-ten-bai]. Đánh số lại tên file các bài phía sau nếu cần và cập nhật
mọi link nội bộ bị ảnh hưởng và ROADMAP.md. Thêm bài mới chỉ cần tạo file .md,
KHÔNG sửa meta.ts. Frontmatter `part` phải khớp title của Part trong meta.ts;
slug = tên file bỏ đuôi .md. Chưa viết nội dung bài, chỉ tạo mục trong ROADMAP (chưa tick).
```

### 6.4. Tách một course thành hai

```
Tách course [course] thành hai course: [course-a] (gồm các bài [..]) và [course-b]
(gồm các bài [..]). Di chuyển file, đổi số thứ tự bài, cập nhật meta.ts, tracks.ts,
ROADMAP.md và mọi link nội bộ. Chạy build để chắc không còn link hỏng. Commit.
```

### 6.5. Gộp hoặc đổi tên course

```
Đổi tên/gộp course [course cũ] thành [course mới]. Cập nhật tên thư mục, id trong meta.ts,
tracks.ts, ROADMAP.md, các link nội bộ và route. Tìm toàn repo để chắc không còn chuỗi
tên cũ. Chạy build rồi commit.
```

---

## 7. Mở rộng sang Backend (kích hoạt Track Backend lần đầu)

> Track Backend đã được dự trù trong khung (Category rỗng thì ẩn). Khi thêm course đầu tiên, Track Backend sẽ tự hiện.

### 7.1. Kích hoạt Track Backend và thêm course đầu tiên

```
Kích hoạt Track Backend và thêm course đầu tiên: [ví dụ: Node.js cơ bản | Express | NestJS | SQL | Prisma | Python].

Bước 1: Xác định Category đúng cho course này
(languages = ngôn ngữ/runtime, frameworks = NestJS/Express..., libraries = Prisma/Zod server/JWT...).
Bước 2: Cập nhật AGENT.md, thêm mục "Quy ước riêng cho Track Backend":
- Domain demo vẫn User / Post / Todo để nhất quán toàn dự án.
- Code demo chạy được bằng [Node.js version X / Python Y], ghi rõ lệnh chạy.
- Bài có phần chạy lệnh terminal thì trình bày dạng khối ```bash, kèm kết quả mong đợi.
- Khuôn bài 6 mục + 3 lớp + mục cuối "Đối chiếu tài liệu chính chủ" áp dụng y như Frontend.
- Nguồn chính chủ của course: [liệt kê].
Bước 3: Đề xuất danh sách bài (Part Cơ bản, Part Nâng cao), chờ tôi duyệt.
Bước 4: Sau khi duyệt: thêm vào ROADMAP.md (mục "# BACKEND"), tạo thư mục
src/content/backend/[category]/[course-id]/ (meta.ts, cheatsheet.ts, lessons/), đăng ký
trong tracks.ts. Website chỉ HIỂN THỊ nội dung, KHÔNG chạy server thật.
Không sửa code khung. Chưa viết nội dung bài. Cập nhật PROGRESS.md, commit.
```

### 7.2. Thêm course Backend tiếp theo (khi Track Backend đã có)

```
Thêm course Backend mới: [tên course], Category [languages | frameworks | libraries].
Làm đúng quy trình mục 6.1 (thiết kế trước, duyệt, rồi đăng ký). Áp dụng "Quy ước riêng
cho Track Backend" trong AGENT.md. Đề xuất thứ tự học so với các course Backend hiện có.
```

### 7.3. Gợi ý bộ course Backend (tham khảo để lập ROADMAP)

| Category | Course gợi ý | Nguồn chính chủ gợi ý |
| --- | --- | --- |
| Programming Languages | Node.js (runtime + module + fs/http cơ bản), Python | nodejs.org/docs, docs.python.org |
| Frameworks | Express, NestJS | expressjs.com, docs.nestjs.com |
| Libraries & Tools | Prisma, JWT/Auth, Zod phía server, SQL cơ bản | prisma.io/docs, zod.dev |

Gợi ý thứ tự: Node.js → Express → SQL → Prisma → Auth → NestJS. Bạn tự điều chỉnh theo nhu cầu.

### 7.4. Thêm Track hoàn toàn mới (ví dụ DevOps, Mobile)

```
Thêm Track mới: [tên track, id dạng chữ thường]. Vẫn dùng 3 Category cố định
(languages, frameworks, libraries); Category rỗng thì ẩn. Đăng ký trong tracks.ts,
tạo thư mục src/content/[track]/, thêm mục vào Navbar và trang Home nếu khung chưa tự sinh
từ tracks.ts (nếu phải sửa khung, báo tôi trước). Chưa thêm course nào. Cập nhật AGENT.md
phần mô tả Track và ROADMAP.md. Chạy build, commit.
```

### 7.5. Thêm Category thứ 4 (chỉ khi thật sự cần)

```
Đề xuất xem có cần thêm Category mới ngoài languages/frameworks/libraries không.
Nếu cần (ví dụ "databases" hay "tools"), nêu lý do và phương án cập nhật AGENT.md,
tracks.ts, sidebar, trang Home. Chờ tôi duyệt trước khi sửa bất cứ thứ gì.
```

---

## 8. Bảo trì, nâng cấp, sửa lỗi

### 8.1. Nâng cấp phiên bản thư viện và kiểm tra bài lỗi thời

```
Thư viện [tên] đã lên bản [số phiên bản]. Làm lần lượt:
1. Đọc changelog/migration guide chính chủ, liệt kê thay đổi ảnh hưởng đến nội dung bài học
   (cú pháp đổi, API bị deprecated, API mới nên dạy).
2. Quét các bài trong course [course], liệt kê bài nào có code/giải thích cần sửa
   (đường dẫn + dòng + sửa thành gì). CHƯA sửa.
3. Sau khi tôi duyệt danh sách, sửa từng bài một, cập nhật link tài liệu nếu đổi, cập nhật PROGRESS.md
   (phiên bản mới) và AGENT.md nếu quy ước cú pháp đổi.
```

### 8.2. Sửa quy ước khi lỗi lặp lại ở nhiều bài

```
Tôi thấy lỗi lặp lại: [mô tả, ví dụ "bài nào cũng thiếu sơ đồ Đọc từ trái sang phải"].
Đừng sửa từng bài vội. (1) Tìm nguyên nhân trong AGENT.md/bài mẫu (quy ước mơ hồ? thiếu ví dụ?).
(2) Đề xuất đoạn sửa AGENT.md để lỗi này không lặp lại. (3) Sau khi tôi duyệt và bạn sửa
AGENT.md, quét các bài đã viết, liệt kê bài bị ảnh hưởng và sửa theo từng bài (mỗi lượt một bài).
```

### 8.3. Đổi design token / giao diện

```
Đổi giao diện: [mô tả, ví dụ "accent đổi từ indigo sang emerald", "đổi font sang Inter"].
Chỉ sửa src/styles/tokens.css (và font import nếu cần). Không hardcode màu trong component.
Nếu component nào hardcode màu/font, liệt kê và chuyển sang dùng token. Kiểm tra cả light và dark,
tương phản AA. Cập nhật AGENT.md mục 3 cho khớp, commit.
```

### 8.4. Sửa lỗi build / lỗi TypeScript

```
`npm run build` đang lỗi: [dán log lỗi].
Tìm nguyên nhân gốc, sửa tối thiểu, không đổi quy ước dự án, không thêm thư viện mới.
Giải thích ngắn nguyên nhân. Chạy lại build để xác nhận sạch lỗi rồi commit.
```

### 8.5. Sửa bug giao diện

```
Bug: [mô tả hiện tượng, trang nào, thiết bị/trình duyệt nào, cách tái hiện].
Mong đợi: [mô tả đúng]. Tìm nguyên nhân, sửa tối thiểu trong file liên quan, không refactor
rộng. Với bug hiển thị bài học, kiểm tra thêm ở mobile (390px) và dark mode.
```

### 8.6. Rà soát toàn course trước khi coi là hoàn thành

```
Rà soát course [course]: (1) tất cả bài trong ROADMAP đã có file và đã tick?
(2) mỗi bài có frontmatter đủ (title, level, goals, quiz 3 câu, docs)? (3) link nội bộ
"bài tiếp theo"/"xem thêm" đều trỏ đúng? (4) thuật ngữ nhất quán giữa các bài?
(5) mỗi khái niệm được giải thích trước khi bài khác dùng nó? Chỉ liệt kê vấn đề,
chưa sửa. Sau khi tôi duyệt mới sửa.
```

### 8.7. Tối ưu hiệu năng trước khi ra mắt

```
Kiểm tra hiệu năng: course có lazy-load bằng import() không, bundle chính nặng bao nhiêu,
Shiki chỉ nạp các ngôn ngữ cần dùng (ts, js, vue, bash, json, css, html), ảnh/ font có tối ưu không.
Đề xuất các thay đổi theo thứ tự ưu tiên, chờ tôi duyệt rồi mới sửa.
```

---

## 9. Quy tắc dùng AI hiệu quả (nhắc nhanh)

1. **Một lượt một bài.** Gen nhiều bài một lúc thì bài sau sẽ cụt.
2. **Bài mẫu + checklist** hiệu quả hơn mô tả bằng lời. Luôn tham chiếu `axios-zod/01-intro.md`.
3. **Thiết kế trước, viết sau**: với course/Part mới, bắt AI đề xuất danh sách bài, bạn duyệt rồi mới viết.
4. **Chỉ định file cần sửa** để AI không quét cả repo (tốn token).
5. **Lỗi lặp lại thì sửa `AGENT.md`**, không sửa từng bài.
6. **Commit sau mỗi bài** và cập nhật `PROGRESS.md` ngay, đừng đợi cuối phiên.
7. **Link docs do AI viết có thể sai**: thỉnh thoảng bấm thử, hoặc dùng prompt 4.6.
8. **Đổi account/chat**: dán prompt 3.1, mọi thứ còn lại nằm trong repo. Nhớ push GitHub sau mỗi phiên.
9. **Dùng model mạnh** cho thiết kế kiến trúc (Giai đoạn 1, 2, thêm Track mới), **model rẻ hơn** cho việc viết bài lặp lại theo khuôn.

---

## 10. Checklist hoàn thành một bài

- [ ] File đúng đường dẫn, tên `NN-ten-bai.md`
- [ ] Frontmatter đủ: `title`, `level`, `goals`, `quiz` (3 câu), `docs`
- [ ] Mục tiêu 2-3 dòng, bắt đầu bằng động từ
- [ ] Giải thích ≥ 3 đoạn, có ví von đời thường, nói VÌ SAO
- [ ] Mỗi API mới đủ khuôn 3 lớp (+ sơ đồ "Đọc từ trái sang phải" nếu dòng code dài/generic)
- [ ] Lỗi thường gặp ≥ 3, có code Sai/Đúng + giải thích
- [ ] Tóm tắt 3-5 ý
- [ ] Mục cuối "Đối chiếu tài liệu chính chủ" có link hợp lệ, mỗi link có 1 dòng nói đối chiếu phần nào
- [ ] Code tiếng Anh, comment/giải thích tiếng Việt, không dùng `any`, snippet ≤ ~25 dòng
- [ ] Đã tick `ROADMAP.md`, cập nhật `PROGRESS.md`, commit
````

## File: DevAtlas/ROADMAP.md
````markdown
# ROADMAP (tick [x] khi bài đã xong và đạt khuôn)

Đường dẫn: src/content/frontend/<category>/<course>/lessons/NN-ten-bai.md
Thứ tự làm: axios-zod (chứa bài mẫu) → javascript → typescript → vue → tailwindcss.
Thứ tự HỌC hiển thị trên web: Languages → Frameworks → Libraries.
Mỗi bài phải có mục cuối "Đối chiếu tài liệu chính chủ" (AGENT.md mục 7).

# KHUNG & TÍNH NĂNG CHUNG

- [x] Khung: layout 3 cột, router /:track/:category/:course/:lesson, tokens.css, dark mode
- [x] Đăng ký tracks.ts + meta.ts (Track → Category → Course → Part, level), sidebar nhóm theo Category
- [ ] Component: CodeBlock, LessonLayout, Quiz, SyntaxBreakdown, Sidebar, DocsReference (xong), CheatsheetCard (Giai đoạn 4)
- [x] Pipeline render .md (frontmatter, mục lục phải, Shiki, thẻ DocsReference từ frontmatter `docs`)
- [x] Trang Home (chia Track, 3 khối Category) + TrackHome + CourseHome
- [ ] Tìm kiếm Ctrl+K xuyên course
- [ ] Trang Cheatsheet (mỗi course 1 cheatsheet, có tìm kiếm + copy)
- [ ] Trang Playground (Axios + Zod, gọi API thật)
- [ ] Deploy Vercel

# [Frontend / Libraries & Tools] COURSE: axios-zod  (làm đầu tiên)

Nguồn chính chủ: axios-http.com, zod.dev

## Part A: Axios (Cơ bản)

- [x] 01-intro (BÀI MẪU CHUẨN — đã xong nội dung .md và nối pipeline render Giai đoạn 2)
- [ ] 02-http-methods  03-request-options (params/headers/data/timeout)
- [ ] 04-axios-create  05-generic-response  06-interceptor-request  07-interceptor-response
- [ ] 08-error-handling  09-abort-request  10-api-structure

## Part B: Zod (Cơ bản)

- [ ] 11-zod-intro  12-primitives  13-object-array  14-optional-default  15-enum-union
- [ ] 16-constraints  17-parse-safeparse  18-infer  19-error-fields  20-transform-coerce  21-refine

## Part C: Kết hợp Axios + Zod (Cơ bản, trọng tâm production)

- [ ] 22-validate-response  23-request-helper  24-error-classes  25-user-service
- [ ] 26-use-async  27-form-validation  28-project-structure  29-production-checklist

## Part D: Nâng cao

- [ ] 30-adv-axios-adapter-transform  31-adv-axios-progress  32-adv-axios-retry-cache
- [ ] 33-adv-zod-preprocess-pipe  34-adv-zod-brand  35-adv-zod-recursive
- [ ] 36-adv-zod-discriminated-union  37-adv-zod-custom-error

# [Frontend / Programming Languages] COURSE: javascript

Nguồn chính chủ: developer.mozilla.org (MDN)

## Part A: Cơ bản

- [ ] 01-intro-variables (let/const, kiểu dữ liệu)  02-operators-conditions  03-loops
- [ ] 04-functions (khai báo, arrow, tham số mặc định)  05-arrays (map/filter/find/reduce)
- [ ] 06-objects (destructuring, spread, optional chaining)  07-modules (import/export)
- [ ] 08-this-scope-closure (mức cơ bản)  09-async (Promise, async/await, try/catch)
- [ ] 10-fetch-json  11-dom-events (cơ bản)  12-error-handling

## Part B: Nâng cao

- [ ] 13-adv-prototype-class  14-adv-event-loop  15-adv-generators-iterators
- [ ] 16-adv-proxy-reflect  17-adv-closures-patterns

# [Frontend / Programming Languages] COURSE: typescript

Nguồn chính chủ: typescriptlang.org/docs

## Part A: Cơ bản

- [ ] 01-intro (vì sao TS)  02-basic-types  03-interface-type  04-functions-typing
- [ ] 05-union-literal  06-arrays-tuples-enums  07-generics-basic  08-optional-readonly
- [ ] 09-type-narrowing  10-utility-types (Partial/Pick/Omit/Record)  11-modules-tsconfig
- [ ] 12-typing-api-data (typing dữ liệu API)

## Part B: Nâng cao

- [ ] 13-adv-generics-constraints  14-adv-conditional-types  15-adv-mapped-types
- [ ] 16-adv-template-literal-types  17-adv-infer-keyword  18-adv-declaration-files

# [Frontend / Frameworks] COURSE: vue

Nguồn chính chủ: vuejs.org, router.vuejs.org, pinia.vuejs.org

## Part A: Vue cơ bản

- [x] 01-intro-setup
- [x] 02-template-syntax
- [x] 03-reactivity (ref/reactive)
- [x] 04-computed-watch
- [x] 05-conditional-list (v-if/v-for)
- [x] 06-events-forms (v-model)
- [x] 07-components-props-emit
- [x] 08-slots
- [x] 09-lifecycle
- [x] 10-composables
- [x] 11-provide-inject
- [x] 12-typing-vue-ts (defineProps/defineEmits với TS)

## Part B: Vue Router

- [x] 13-router-setup
- [x] 14-dynamic-routes
- [x] 15-nested-routes
- [ ] 16-navigation (RouterLink, useRouter)
- [ ] 17-navigation-guards  18-lazy-loading-routes

## Part C: Pinia

- [ ] 19-pinia-intro  20-define-store (setup store)  21-state-getters-actions
- [ ] 22-pinia-ts  23-storeToRefs  24-pinia-with-axios (gọi API trong action)

## Part D: Nâng cao

- [ ] 25-adv-custom-directives  26-adv-teleport-suspense  27-adv-render-functions
- [ ] 28-adv-plugins  29-adv-performance (shallowRef, v-memo)  30-adv-pinia-plugins-persist

# [Frontend / Libraries & Tools] COURSE: tailwindcss

Nguồn chính chủ: tailwindcss.com/docs

## Part A: Cơ bản

- [ ] 01-intro-setup  02-utility-first  03-spacing-sizing  04-typography-colors
- [ ] 05-flexbox-grid  06-responsive (breakpoints)  07-states (hover/focus)  08-dark-mode
- [ ] 09-borders-shadows  10-component-patterns (button, card, form)  11-with-vue

## Part B: Nâng cao

- [ ] 12-adv-customize-theme  13-adv-custom-utilities-plugins  14-adv-animation
- [ ] 15-adv-arbitrary-values  16-adv-group-peer-variants  17-adv-design-tokens

# BACKEND (để trống, thêm sau)

- Ví dụ: [Backend / Programming Languages] nodejs, [Backend / Frameworks] nestjs, [Backend / Libraries & Tools] prisma
````

## File: DevAtlas/tsconfig.app.json
````json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.vue"]
}
````

## File: DevAtlas/tsconfig.json
````json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
````

## File: DevAtlas/tsconfig.node.json
````json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
````

## File: DevAtlas/vite.config.ts
````typescript
import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
````
