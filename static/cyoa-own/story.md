# The Estimand Strikes Back — story file

How this file works (everything above the first `## ` line is ignored by the page):

- Each scene starts with a line: `## id | type | column,row`
  - **id**: short name that choices point to. Don't rename one without updating the choices that lead to it.
  - **type**: mid (start/crossroads), gate, lesson (loops back), trap (bad ending), end (legitimate ending)
  - **column,row**: position on the map (column 0–10 left to right, row 0–7 top to bottom)
- The next line `### ...` is the scene title.
- Paragraphs are separated by a blank line. *Italic* and **bold** work.
- Choices are list items: `- [What the button says](id-it-leads-to)`
- Sources: `> Source:` is for published work and shows in both versions. `> Working source:` is for drafts, talks, slides and anything not yet published; it shows only in the working version.
- Two versions: the public page is the production version (no hints under the choices, no working sources, no review marks). The working version shows everything; open it with `?work` at the end of the address (also on a local server, e.g. http://localhost:8000/?work).
- Own-question mode: players can bring their own research question. `[[example text||own-question text]]` shows the first part in the vitamin B example and the second part when a player uses their own question. Fill-ins: `{X}` exposure, `{Y}` outcome (`{Xc}`/`{Yc}` capitalised, `{lvlX}` "levels of" the exposure), `{Q}` their objective sentence, `{LINK}` their linking word (association, relationship, impact…), `{aLINK}` the same with a/an, `{COV}` what they adjusted for, `{COVP}` the same in brackets (or nothing). A choice can end with `?assoc`, `?disguised`, `?causal`, `?own` or `?example` to show only in that case.
- Diagrams: a line `![description](fig-name.svg)` shows that SVG file from this folder at that point in the scene.
- Tables: lines starting with `|`, cells separated by `|`, as in Markdown. The first row is the header and the first column is the row labels. A `|` inside a cell is written `\|`. A cell that is just `?` is shown greyed out.
- Review marks (working version only): add a line `> Reviewed` to a scene once you have gone through it, or `> Incomplete: what is missing` for a scene that still needs work. Players never see these lines.
- Any text is fine, including apostrophes and quotation marks.


## start | mid | 0,3
### The manuscript

You have just written a paper which you are really excited about and would like to submit. The only thing you are worried about is whether your research question is appropriate. There is renewed interest and discussion in epidemiology surrounding what is and is not a good research question. You decide to ask someone you know who keeps up with these things. You send them your research question:

- [Read their reply](purpose) ?assoc
- [Read their reply](disguise) ?disguised
- [Read their reply](already) ?causal

> Source: [Labrecque & Kezios, BMJ 2026;392:e085749](https://doi.org/10.1136/bmj-2025-085749), Box 1
> Reviewed

## purpose | mid | 1,3
### What is this research for?

```
To: you@university.org
From: A colleague <colleague@university.org>
Date: 



Dear colleague,

Clearly a lot of work has gone into this paper. But it's not clear to me what the goal of your paper is. In your objective sentence you say it's “[[to estimate the association between taking vitamin B supplements and dementia risk||{Q}]].” Is this {LINK} meant to be something [descriptive, predictive or causal](https://www.tandfonline.com/doi/full/10.1080/09332480.2019.1579578)? Or do you really just want to know {aLINK}? 

Dr. Jessica Young has this [nice trick](https://www.ovid.com/jnls/epidem/fulltext/10.1097/ede.0000000000001704~story-led-causal-inference) to help people decide what kind of research questions they have:

> Suppose I gave you R (SAS, STATA) code and guaranteed that running this code provides the optimal analysis for your question. You run it and output a point estimate in the expected direction, the confidence interval is narrow. The P value is less than . How would you explain the implications of your results in the Discussion section? What will you suggest should be done next based on your findings?

So how would you describe what should be done next given the results you've found?

Best,

Your colleague

```


- [[[Tracking how dementia risk differs between users and non-users||Describing how {Y} varies with {X}]]](desc1)
- [[[Deciding who should be screened for dementia||Predicting {Y} for individual people]]](pred1)
- [[[Deciding whether people should take vitamin B||Deciding whether intervening on {X} would change {Y}]]](admit)
- [I just want the {LINK}.](which)

> Working source: Labrecque & Kezios, “Why are we still using associational language in research questions?” (forthcoming, EJE)
> Reviewed

## which | gate | 2,3
### Which {LINK} is “the” {LINK}?

```
To: you@university.org
From: A colleague <colleague@university.org>
Date: 


Dear colleague,

Could you be more specific about what you mean by the {LINK}? There are many, many [[associations||versions of the {LINK}]] that could be estimated between [[vitamin supplements and dementia||{X} and {Y}]]:

[[- the crude association
- the association adjusted for age and sex
- the association adjusting for all possible confounders
- the association adjusted for the variables you chose to adjust for in your analysis (age, sex, baseline cognition, APOE and education). ||- the crude {LINK}
- the {LINK} adjusted for age and sex
- the {LINK} adjusting for all possible confounders
- the {LINK} adjusted for the variables you chose to adjust for in your analysis{COVP}]]
- and many, many more

[[These are all different associations which could qualify as "the" association.||These are all different quantities, and any of them could qualify as "the" {LINK}.]] Which one do you mean?

Best,

Your colleague

```


- [The crude one](crude)
- [[[The one adjusted for my five covariates||The one adjusted for my covariates]]](spec)
- [The one adjusted for confounders](confof)
- [Any of them; they are all “the {LINK}”](many)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), “What associations are and how they arise”
> Reviewed

## many | lesson | 2,2
### [[There are as many associations as analyses||There are as many versions of the {LINK} as analyses]]

[[The words "the association" imply there is one association that you are interested in. The associations listed before all estimate different things. They cannot, therefore, all be "the association". You must choose one. ||The words "the {LINK}" imply there is one {LINK} that you are interested in. The quantities listed before all estimate different things. They cannot, therefore, all be "the {LINK}". You must choose one.]]

- [Back to the gate](which)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)
> Working source: CIIG talk, May 2026
> Reviewed

## crude | gate | 2,4
### The crude comparison

A crude [[comparison of dementia risk in users and non-users||description of how {Y} varies with {X}]] is a perfectly good thing to want to know. It answers a valid and useful descriptive question. 

But your methods section says you [[used a causal graph which suggested adjusting for age, sex, baseline cognition, APOE and education||adjusted for {COV}]]. Why did you choose to adjust for these variables?

- [You're right. I shouldn't have adjusted. I only want the comparison.](desc1)
- [They are confounders and so I need to adjust for them.](confof)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), “Non-causal language in descriptive or predictive research questions”
> Reviewed

## confof | lesson | 3,4
### Confounded relative to what?

Confounding is a problem for causal questions: it's what stops an association from being an effect. If you don't want an effect, then the closest thing to "just {aLINK}" is a description of how [[dementia risk differs between people who do and don't take vitamin B||{Y} varies with {X}]]. That's a descriptive question.

If your question is truly descriptive, then you don't need to adjust for confounding. Only if you are answering a causal question are you required to control all confounding. 

![Causal diagram: L causes vitamin B use and dementia](fig-dag.svg)

It's ok to adjust for variables in a descriptive study, but they are chosen for [other reasons than to control confounding](https://pubmed.ncbi.nlm.nih.gov/29254468/).

If you say you are adjusting for these variables because you want to control all confounding, you are admitting your question is causal.

- [So my question is causal](admit)
- [Tell me more about adjustment to answer descriptive questions](spec)

> Working source: EJE commentary, Problem 1; talk “What is the causal effect?”, Oct 2026
> Reviewed

## spec | gate | 3,3
### Can I just be more specific?

So the question you're interested in is "[[to estimate the association between taking vitamin B supplements and dementia risk, adjusted for age, sex, baseline cognition, APOE and education||{Q}, adjusted for {COV}]]". But how and why did you choose these covariates?

The answer really matters. The reason you adjust for something tells you what you're trying to learn. If you adjusted to remove confounding, you're trying to estimate a causal effect. If you adjusted because you want to remove some differences between the groups you're comparing but not all, you're answering a descriptive question. And if you can't say why you chose those variables, are you sure you really understand your research question?

- [I chose them with a DAG, to control confounding](admit)
- [I wanted to remove some differences between the groups I'm comparing, like age and sex, but not all](descadj)
- [They're the standard set in my field, or what I had in my data](nobias)
- [It doesn't matter why. My question is the {LINK} adjusted for these variables](nobias)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Issue 1: research questions should come before the methods
> Reviewed

## ticket | lesson | 3,2
### A ticket to nowhere

Imagine buying a train ticket and leaving the destination blank. You get on the train and, wherever it stops, you get off and say "this is where I wanted to go." You can never be late, never get lost and never end up at the wrong station.

If you say you're not interested in a causal question but in an associational question, each time you change your covariates, you change the question. This is problematic because it means the covariates are what is choosing your destination, not you. 

A research question is supposed to work the other way around. You choose your destination and you use covariates to help you get there.

- [Back to the email](nobias)

> Source: [Labrecque, “Epidemiologic research questions are too often a ticket to nowhere”, AJE 2026](https://pubmed.ncbi.nlm.nih.gov/42841216/)
> Reviewed

## nobias | gate | 4,3
### Biased away from what?

```
To: you@university.org
From: A colleague <colleague@university.org>
Date: 



Dear colleague,

Thanks for the new version. [[I see the research question is now "to estimate the association between vitamin B supplements and dementia risk, adjusted for age, sex, baseline cognition, APOE and education."||I see the research question is now "{Q}, adjusted for {COV}."]]

But now I'm confused by your limitations paragraph. You write that your results may be biased by unmeasured confounding. How can you have unmeasured confounders if the question you ask and your analysis adjust for exactly the same variables? The only way you could have an unmeasured confounder is if the reserach question you state is not really your true research question. 

So your options are either to remove the mention of unmeasured confounding from your limitations or your true question is not the one you state in your manuscript. Maybe one way to help you think about this is to think about what you would do if someone told you about a confounder that you had not adjusted for.

Best,

Your colleague

```

- [The paragraph goes. No confounding, no bias, no problem.](noLimits)
- [If I find another confounder, I'll just add it to the question](ticket)
- [I am worried about unmeasured confounding because I'm worried my estimate will be biased away from the effect of [[vitamin B on dementia||{X} on {Y}]]](admit)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Issue 2: questions about associations make it difficult to talk about bias
> Reviewed

## noLimits | gate | 5,3
### A paper with nothing wrong with it

Your paper is now perfectly consistent. The question asks for an adjusted {LINK}, the methods estimate exactly that {LINK} and there is nothing for it to be biased away from. No reviewer will ever find a flaw!

There's just one problem left. The last paragraph of your discussion still says that [[vitamin B supplements "may protect against dementia"||{X} "may affect {Y}"]] and that "a randomized trial is warranted."

But every answer you have given thus far implies you are not interested in estimating a causal effect and both of those statements require causal evidence. Shouldn't you also get rid of these suggestions?

- [Keep it. It's only a tentative suggestion.](stolen)
- [Cut it. We just report the adjusted {LINK}.](hollow)

> Working source: Stolen causal inference (draft), definition of a causal claim
> Reviewed

## hollow | gate | 6,3
### Why go to all that trouble?

Your paper now reports an adjusted {LINK} and says nothing about what it means. Before you submit, ask yourself what a reader is supposed to do with it. What would the reader do differently after having read your paper (assuming they believe your results)?

The problem is that an association on its own isn't evidence for anything. It only becomes evidence once it's tied to a question. If the question is descriptive, [[it's evidence about how dementia risk differs between groups of people. If the question is predictive, it's evidence about whether vitamin B use helps predict who will get dementia. If your question is causal, it might be evidence about the effect of vitamin B.||it's evidence about how {Y} differs between groups of people. If the question is predictive, it's evidence about whether {X} helps predict {Y}. If your question is causal, it might be evidence about the effect of {X}.]] Tied to no question at all, there is nothing for the number to be right or wrong about. You can't even say what bias would mean.

You are not alone. In a sample of articles from top epidemiology journals, 69% stated "seemingly causal" goals that didn't fit cleanly into description, prediction or causation.

What is your study evidence for?

- [It's hypothesis-generating. It tells us whether a trial is worth doing or whether the question should be studied more carefully in a causal way.](hypgen)
- [Ok. Maybe you're right. My question is descriptive.](desc1)
- [Ok, I'm convinced, my question is causal.](admit)

> Source: [Kezios, Epidemiol Rev 2021](https://doi.org/10.1093/epirev/mxab008)
> Working source: Stolen causal inference (draft)
> Reviewed

## hypgen | gate | 7,3
### Is an association evidence for a trial?

We are very used to reading studies that say "we're only claiming to have found associations" and then go on to say "this result should be further studied with an RCT". Many RCTs also state that part of the motivation for running them is from associational research.

Here's a thought experiment. Imagine someone convinced you that there is a strong confounder that you haven't measured. Would you still use your result to argue for a trial? Probably not. If there is an unmeasured confounder, you will find an association whether the effect is causal or not. How could that possibly serve as evidence to do a trial? 

Associations alone are not evidence of anything. If you want to generate evidence that can be used to motivate a trial, you still need to make causal assumptions that make it reasonable that there is a possibility that the association you found is the result of a causal effect and not some other bias mechanism. So you don't get to ignore these causal assumptions if you're just looking at an association. 

If you want to produce evidence regarding whether or not a trial is worth doing, the best way to do that is NOT to do an associational study. It's to do the best causal study possible follow the rules of causal inference to the extent you can and then interpreting the results with caution and nuance. 

- [I'll call it an association and let readers draw their own causal conclusion](stolen)
- [Then I'll do the best causal analysis I can](admit)

> Working source: EJE commentary; CIIG talk, “Are associations evidence for causation?”
> Reviewed

## stolen | trap | 8,3
### Ending: stolen causal inference

Bertrand Russell once wrote that "the method of 'postulating' what we want has many advantages; they are the same as the advantages of theft over honest toil."

Russell was talking about mathematicians but there's a similar phenomenon in health research where people arrive at causal conclusions (or conclusions that require causal inference) without doing the causal inference. I call this stolen causal inference.

There is a huge, and I mean HUGE, body of literature on causal inference which talks about how to produce causal evidence with observational (or any) data. There is no excuse for not using causal inference if you are coming to any kind of causal conclusion.

Sure, this type of "associational" paper can be published, even in high-impact journals, but that doesn't remove the fact that any causal conclusions from such studies are not justified.

- [I want to arrive at my causal conclusions honestly](c1)
- [Start over](start)

> Source: [Russell, Introduction to Mathematical Philosophy, 1919](https://www.gutenberg.org/ebooks/41654)
> Working source: Labrecque & Wang, Stolen causal inference (draft)
> Reviewed

## admit | mid | 4,5
### So your question is causal then?

[[So, what you want to know, then, is what would happen to people's risk of dementia if they took vitamin B supplements.||So, what you want to know, then, is what would happen to {Y} if {X} were different.]] That's a causal question.

It sometimes feels weird to admit our question is causal. Most of us were taught to avoid causal language. Do you have any objections to using causal language in your question?

- [Causal language claims more certainty than I have](humility)
- [My data are observational, and observational data can't answer causal questions](obsdata)
- [The journal won't let me use causal language](journal)
- [Surely there is such a thing as an "associational" research question](table2)
- [No objections. Show me how to answer a causal question.](c1)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Fig 1
> Reviewed

## obsdata | lesson | 3,5
### My data can't answer causal questions, so it's an association

This is probably the most common reason people give for using associational language. But it mixes up what you want to know with how well you can answer it.

First, does the destination on you ticket change if your train breaks down in the wrong city? No, the train breaking down doesn't change the fact that you want to get to a different city. The same is true of research questions. You ask the question you want the answer to. You don't change your research question just because there were problems getting the answer you wanted. If you think there are problems with your answer, write that in your discussion section. Give the reader all the reason they should believe your results and all the reasons they should not. 

Second, it isn't true that observational data can't answer causal questions. If it was true, there are thousands or tens of thousands of articles and textbooks that clearly explain how you come to causal conclusions with observational data that would need to be retracted. Causal inference tells us exactly how and when we should come to causal conclusions: when we have good reason to believe that the causal assumptions we rely on are satisfied. Whether they hold in your study is something you have to argue for, and that's hard. But it's better to do this hard word than to take the easy way out and say "it's just an association."

Third, if it were true, nothing could ever justify the first trial. Trials are usually run because observational studies suggested an effect. If those studies weren't allowed to be about effects, they couldn't be a reason to run a trial either.

- [Fair. Back to my objections.](admit)
- [I have seen the light! My question is causal.](c1)

> Source: [Labrecque, AJE 2026 (ticket to nowhere)](https://pubmed.ncbi.nlm.nih.gov/42841216/); [Prasad et al., J Clin Epidemiol 2013](https://doi.org/10.1016/j.jclinepi.2012.11.005)
> Working source: Separating research questions from uncertainty (draft)
> Reviewed

## humility | lesson | 3,6
### Two dimensions, not one

People often use "associational" to mean "uncertain" and "causal" to mean "certain." But these are two different things: what you are asking and how sure you are of the answer.

![One scale versus two dimensions](fig-two-dimensions.svg)

A causal question can have a very uncertain answer. The answer can even be "we don't know." And a descriptive question can have a very certain one. Putting all of this on a single scale running from association to causation makes it impossible to separate the question from how certain you are about the answer.

Your research question is what you want to know. It isn't a promise about what your study will be able to deliver. You can express all the uncertainty you like in your discussion, which is where it belongs.

- [Fair. Back to my objections.](admit)
- [I have seen the light! My question is causal.](c1)

> Source: [Petitti, AJE 1991](https://pubmed.ncbi.nlm.nih.gov/1985440/); [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)
> Working source: Labrecque, Separating research questions from uncertainty (draft)
> Reviewed

## journal | gate | 4,6
### But the journal won't let me

Some journals only allow causal language for randomized trials and sometimes for Mendelian randomization. That's a strange place to draw the line, since Mendelian randomization is observational and relies on strong assumptions that can't be tested. What these rules really do is use study design as a stand-in for certainty, which is the same mix-up of question and certainty you may have already run into.

But a rule is a rule and you still need to publish your paper somewhere. What do you do?

- [Use associational language because the journal forces you to, but do the causal work anyway](pragmatic)
- [Push to change the rule](editor)

> Source: [Dahabreh & Bibbins-Domingo, JAMA 2024](https://doi.org/10.1001/jama.2024.7741)
> Working source: Separating research questions from uncertainty (draft)
> Reviewed

## pragmatic | end | 4,7
### Ending: play the game, but do the work

Not every paper has to be where you fight this, especially if you're early in your career and a rejection costs you more than it costs the journal.

Design your study as a causal study. Do the best causal analysis you can, state your assumptions and argue for them. Then write it up in whatever language the journal requires. The words in the paper may say association, but the thinking behind it will be causal, and that's what determines whether your results are any good.

And when you're in a position to change the rule, as a reviewer, an editor or on an editorial board, change it.

- [Walk the causal road anyway](c1)
- [Start over](start)

> Working source: “What is the causal effect?” talk, Oct 2026; CIIG talk, May 2026
> Reviewed

## editor | end | 5,7
### Ending: the ball is in your court

As long as journals don't allow causal language, researchers have very little reason to learn causal inference. Why learn to state and defend assumptions for a question you aren't allowed to ask?

You can change that. As an author, make the case to the editor that your question is causal and should be written that way, even if it costs you a round of review (and you're not a PhD or early-career researcher who is putting their career in jeopardy). As a reviewer or editor, when you get a paper with an associational research question, ask the authors which association is "the" association. Ask them what their results should be used for. Ask that research questions be clearly descriptive, predictive or causal, and that causal questions come with their assumptions and the arguments for them.

- [Start over](start)

> Working source: Harvard Epidemiology seminar; CIIG talk
> Reviewed

## table2 | gate | 5,6
### Fill in the association column

If association really is its own kind of research question, separate from description, prediction and causation, then you should be able to say what its estimand is, how to estimate it, what assumptions it needs, how to choose covariates and what bias means for it. And at least some of these should be different from the other three.

| Research task | Description | Prediction | Causation | Association |
|---|---|---|---|---|
| Example research question | “What is the incidence of Y among people in the population with A?” | “Does A help predict risk of Y beyond established predictors X?” | “What is the effect of A on Y?” | ? |
| Estimand | Incidence of Y among people with A in the population of interest | Difference in a prespecified measure of predictive performance between a model including A and X and a model including just X | ψ = E[Yᵃ⁼¹] − E[Yᵃ⁼⁰] | ? |
| Estimator/estimation approach | Proportion, incidence rate, survival-based methods (e.g., Kaplan-Meier), survey-weighted methods, etc. | Prediction model/algorithm + validation procedure | Regression coefficient, standardization, inverse probability of treatment weighting, etc. | ? |
| Assumptions/conditions for validity | No measurement error; sampling/selection permits valid estimation in the population of interest; appropriate handling of missing data and other sources of selection bias | No measurement error; predictive relationships observed in the development data are applicable to the population and setting in which prediction models will be applied; appropriate handling of overfitting; appropriate handling of missing data and other sources of selection bias | Consistency; positivity; conditional exchangeability; no measurement error; well-specified models | ? |
| Covariate selection | May be unnecessary or may be used to define subgroups or standardize to the population of interest | X comprises the reference set of established predictors; A is added to evaluate its incremental predictive value; causal roles of predictors do not determine their inclusion | Select variables to satisfy conditional exchangeability (e.g., with a DAG) | ? |
| Estimate | Estimated incidence of Y among people with A | Estimated difference in predictive performance with vs. without A | ψ̂, e.g. by standardization: Σₗ (Ê[Y\|A=1,L=l] − Ê[Y\|A=0,L=l]) P̂r(L=l) | ? |
| Interpretation | Estimated incidence of Y among those with A in the population of interest | Incremental predictive value of A beyond established predictors | Estimated effect of A on Y | ? |
| Bias | Difference between the expectation of the estimate and the true descriptive quantity | Difference between the expectation of the estimated improvement in predictive performance and true improvement in predictive performance | E[ψ̂] − (E[Yᵃ⁼¹] − E[Yᵃ⁼⁰]) | ? |

Let's start with the estimand. What quantity is your study trying to estimate?

- [Σₗ (E[Y|A=1,L=l] − E[Y|A=0,L=l]) Pr(L=l), where L are the confounders](t2conf)
- [Σₗ (E[Y|A=1,L=l] − E[Y|A=0,L=l]) Pr(L=)l, but L are the variables that define the comparison I want to describe (e.g., age-standardisation)](desc1)
- [[[How good of a predictor vitamin B use is for dementia risk||How well {X} predicts {Y}]]](pred1)
- [I don't actually know what the estimand, assumptions, etc. of an associational study are](t2conf)

> Working source: EJE commentary, Table 2
> Reviewed

## t2conf | lesson | 6,6
### The column fills itself in

If L is chosen to control confounding, then what you have written down is the standardization estimator from the causal column. To interpret it, you need the causal assumptions: consistency, positivity, exchangeability and no measurement error. Your association column has turned into the causal column.

And if you couldn't fill it in at all, that tells you something too. Every attempt to fill in this column either leaves it empty or ends up copying one of the other three.

So far, at least, association doesn't seem to be a fourth kind of research question. It's a word we use for one of the other three when we don't want to say which.

- [Back to my objections](admit)
- [Show me the causal road](c1)

> Working source: EJE commentary; Journal club 2026
> Reviewed

## desc1 | gate | 2,0
### A descriptive question

If your question is descriptive, would it be more accurate to describe the research question as [[“to describe the difference in five-year dementia risk between people who do and do not take vitamin B?”||“to describe how {Y} varies with {X}”?]] 

[[In your methods section you mention that you used a DAG to choose your covariates and settled on age, sex, baseline cognition, APOE and education level.||In your methods section you mention that you adjusted for {COV}.]] If this is your research question, what is the purpose of adjustment?

- [To remove confounding](confof)
- [I want to see what difference is left after I adjust for these variables](desc2)

> Source: Labrecque & Kezios, BMJ 2026; [Fox et al., AJE 2022](https://doi.org/10.1093/aje/kwac056); [Conroy & Murray, Br J Cancer 2020](https://doi.org/10.1038/s41416-020-1019-z)
> Reviewed

## desc2 | gate | 3,0
### The discussion test

In your discussion, [[if you find the risk of dementia is lower in people taking the supplements, would you suggest mechanisms, say the difference is “explained by” something, or recommend people take supplements?||if you find {Y} varies with {X}, would you suggest mechanisms, say the difference is “explained by” something, or recommend intervening on {X}?]]

- [[[Yes, I could say that supplements may be protective||Yes, I could say that {X} may affect {Y}]]](stolen)
- [[[No, I'm just describing the difference between these groups||No, I'm just describing how {Y} varies with {X}]]](endDesc)

> Working source: Stolen causal inference (draft)
> Reviewed

## endDesc | end | 4,0
### Ending: a legitimate descriptive question

You found the one place where it makes sense to use [[association||“{LINK}”]] in your research question! A descriptive contrast can be described as {aLINK}. Even here, though, the word is risky because people don't always understand the word {LINK} to mean something descriptive. In fact, some people seem to think it's a causal word!

It would be clearest to use language like describe, differences between, distributions or trends instead of the word {LINK}.

- [Start over](start)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Fig 1; e.g., [Ahmad et al., Ann Intern Med 2026](https://doi.org/10.7326/ANNALS-26-00057) (hemoglobin and mortality by age and sex)
> Reviewed

## pred1 | gate | 2,1
### A predictive question

If your goal is to [[decide who should be screened for dementia||predict {Y} for individual people]] then you want to know who is at highest risk. Therefore, your question is predictive. Predictive questions are usually about trying to produce a prediction of the outcome and not about the relationship between two variables. Sometimes, though, predictive questions can be about whether adding a specific variable to a prediction model improves the predictions. In this case, a clearer research question might be [["to assess whether vitamin B supplement use improves the prediction of five-year dementia risk beyond established predictors."||"to assess whether {X} improves the prediction of {Y} beyond established predictors."]]

How will you choose which other variables to include in your prediction model?

- [I will select variables that remove confounding](predconf)
- [I will select variables that are good predictors](pred2)

> Source: Labrecque & Kezios, BMJ 2026; [Steyerberg, Clinical Prediction Models](https://doi.org/10.1007/978-3-030-16399-0)
> Reviewed

## pred2 | gate | 3,1
### The coefficient temptation

[[You find that your model predicts dementia risk well and using vitamin B supplements is a good predictor.||You find that your model predicts {Y} well and {X} is a good predictor.]]

How do you interpret the coefficient of [[vitamin B||{X}]] in the model?

- [[[Vitamin B supplements protect against dementia||This shows an effect of {X} on {Y}]]](stolen)
- [The coefficient is less useful than how [[vitamin B||much {X}]] improves discrimination and calibration](endPred)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)
> Reviewed

## endPred | end | 4,1
### Ending: a legitimate predictive question

This is a perfectly legitimate question and, notice, it never needed the word {LINK}. You can say predict, forecast, classify, discrimination or calibration instead.

In a prediction model, variables are chosen because they help predict, not because of their causal role. That's why the coefficients can't tell you what would happen if [[someone started taking vitamin B||we intervened on {X}]].

- [Start over](start)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Fig 1
> Reviewed

## c1 | gate | 5,5
### 1. State the causal question

```
To: you@university.org
From: A colleague <colleague@university.org>
Date: 



Dear colleague,

Great! I'm glad we're on the same page.

Let's start by writing down what you actually want to know: [[the five-year risk of dementia if everyone took vitamin B supplements, compared with the five-year risk if nobody did.||what would happen to {Y} if we set {X} to one value for everyone, compared with if we set it to another.]] In potential outcomes notation, [[E[Yᵃ⁼¹] − E[Yᵃ⁼⁰].||E[Yᵃ] − E[Yᵃ′], where a and a′ are the two values of {X} you want to compare.]]

[[But what does it mean to "take vitamin B"? Which B vitamins? How much, starting when and for how long?||But what exactly would it mean to intervene on {X}? From what, to what, how, starting when and for how long?]]

Best,

Your colleague

```

- [[[Isn't "Vitamin B use" is clear enough?||Isn't “{X}” clear enough?]]](cons)
- [[[Daily B12 and folate starting at age 65 for five years, compared with no supplements||I'll spell it out: exactly what changes, by how much, when and for how long, compared with what]]](c2)

> Source: [Hernán & Robins, What If](https://miguelhernan.org/whatifbook); [Petersen & van der Laan 2014](https://doi.org/10.1097/EDE.0000000000000078) (Roadmap)
> Reviewed

## cons | lesson | 5,4
### The consistency assumption

[[If "vitamin B use" can mean many different things, then it isn't clear which intervention your estimate is about, and people who take vitamin B in different ways may well have different risks of dementia.||If “{X}” can mean many different things, then it isn't clear which intervention your estimate is about, and people who end up with the same value of {X} in different ways may well have different outcomes.]] This is the consistency assumption.

Among papers using g-methods in top epidemiology journals, only 42% mentioned consistency. In a review of ICU studies, it was 11%. Sad.

- [Back to the question](c1)

> Source: [Eisenberg-Guyot et al., IJE 2025](https://doi.org/10.1093/ije/dyaf015); [Smit et al., npj Digit Med 2023](https://doi.org/10.1038/s41746-023-00961-1)
> Reviewed

## c2 | gate | 6,5
### 2. State every assumption

Now that you know what you want to estimate, you need to show how to get from the causal effect, which you can never observe, to something you can calculate from your data. Every step of that argument needs an assumption. Which ones do you need?

- [No unmeasured confounding](invalid)
- [Consistency, positivity, conditional exchangeability, no measurement error and a correctly specified model](c3)

> Working source: Harvard seminar, “Causal assumptions”
> Reviewed

## invalid | lesson | 7,4
### An invalid argument

All humans are mortal. Socrates is human. Therefore, Socrates is mortal. This is a valid argument: if the premises are true, the conclusion has to be true.

Now drop the middle premise: all humans are mortal, therefore Socrates is mortal. The conclusion might still be true, but it no longer follows from the argument.

![The syllogism with its middle premise crossed out](fig-syllogism.svg)

The same thing happens when a causal analysis only mentions no unmeasured confounding. Without the other assumptions, the conclusion doesn't follow. And this is common. In papers using causal methods in top epidemiology journals, 92% mentioned exchangeability but only 45% mentioned positivity and 42% consistency.

- [Back](c2)

> Source: [Eisenberg-Guyot et al., IJE 2025](https://doi.org/10.1093/ije/dyaf015)
> Working source: Harvard seminar
> Reviewed

## c3 | gate | 7,5
### 3. Argue for the assumptions

A valid argument isn't the same as a sound one. Valid means the conclusion follows from the premises. Sound means the premises are also true.

Arguing that your assumptions hold is by far the hardest part of causal inference and also the part that is most often skipped. How will you argue that people [[who did and didn't take vitamin B||who differ in {X}]] are exchangeable, given your covariates?

- ["We adjusted for known confounders, but residual confounding is possible"](partial)
- [We assume they hold](stolen)
- [A DAG based on subject-matter knowledge, negative controls, quantitative bias analysis and triangulation](c4)

> Working source: Causal inference is not sufficient to infer causation (outline); Harvard seminar
> Reviewed

## partial | lesson | 7,6
### Consistent with anything

"RR 1.15 (95% CI 1.04–1.27). Residual confounding remains possible."

We've all written sentences like these. But without saying how much confounding there could be and in which direction, these two sentences together are consistent with any true effect, from strongly protective to strongly harmful. Why? Because "residual confounding remains possible" puts no limits on how much confounding there could actually be? I could say the RR=10 and that still consistency with the statement above!

You know your data and your topic better than anyone. If you can't say how big the bias might be, who can?

- [Back](c3)

> Working source: CIIG talk (loneliness and CVD); Harvard seminar (coffee and mortality)
> Reviewed

## c4 | gate | 8,5
### 4. Use each word for what it means

You don't have to stop using the word association. You just have to use it for what it means.

The **causal effect** is the true quantity you want to know but can never observe. It belongs in your introduction and research question, and it's what bias is defined relative to.

The **association** is the number your analysis produces. It belongs in your results.

The **estimated causal effect** is that number interpreted through your assumptions, together with a critical look at how violations of those assumptions could bias it. That belongs in your discussion.

- [Write the conclusion](c5)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), Table 1
> Reviewed

## c5 | gate | 9,5
### 5. The conclusion

You've stated your question, your assumptions and your arguments for them. What do you conclude?

- [[[Vitamin B supplements prevent dementia||There is an effect of {X} on {Y}]]](over)
- [[[Vitamin B supplements are associated with a lower risk of dementia, but we can't conclude causation||{Xc} and {Y} are associated, but we can't conclude causation]]](crutch)
- [A careful sentence on how much causal evidence this study adds, which could be a lot or very little](endCausal)

> Working source: “What is the causal effect?” talk, Oct 2026
> Reviewed

## crutch | lesson | 9,4
### The {LINK} crutch

You've done all this work on a causal question and now, at the very last sentence, you retreat to "associated with." Why? Probably because you aren't sure your estimate is the causal effect, and "association" feels like the safe way to say so.

But this treats association and causation as if they were points on the same scale as uncertain and certain: if you're unsure, you say association, and if you're sure, you say causal. They aren't. Association versus causal is about *what question* you're answering (although, as you may have noticed by now, I don't think association is really a question at all). Uncertain versus certain is about *how sure you are* of the answer. These are two separate dimensions, the same two that keep your research question apart from how certain you are of the answer.

![One scale versus two dimensions](fig-two-dimensions.svg)

Once you pull them apart, talking about your results gets much easier. Your question is causal, so you say causal. Then you use the other dimension to say how sure you are:

```
[[Our results suggest vitamin B supplements reduce the risk of dementia,
but we are very uncertain: residual confounding by health-consciousness
could explain much of the effect we estimated.||Our results suggest an effect of {X} on {Y},
but we are very uncertain: residual confounding
could explain much of the effect we estimated.]]
```

That sentence tells the reader exactly what you were trying to learn and exactly how much you think you learned. "Associated with" tells them neither. It just leans on the unprincipled idea that association means uncertain and causation means certain.

- [Back to my conclusion](c5)

> Working source: Labrecque, Separating research questions from uncertainty (draft)
> Reviewed

## over | lesson | 9,6
### Asking is not answering

Asking a causal question doesn't necessarily make your answer causal. How strongly you can conclude something depends on how strong your arguments for the assumptions are. If those arguments are weak, your conclusion should be too.

- [Back](c5)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749), “Asking a causal question does not mean the estimate will be causal”
> Reviewed

## endCausal | end | 10,5
### Ending: honest toil

Your research question used the word {LINK}, and it turned out that the question behind it was causal all along.

Admitting that didn't cost you anything. Your answer can still be uncertain. It can even be "we don't know." But now you know where you were trying to go, what you had to assume to get there and why you think those assumptions hold. Causal inference tells you which assumptions you need. Inferring causation means showing that they hold.

You may now look at your old papers. Sorry about the doubt and grief.

- [Start over](start)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)
> Working source: Causal inference is not sufficient to infer causation (outline)
> Reviewed

## disguise | gate | 1,4
### A word in disguise

Your research question uses the word “{LINK}”. It sounds safe. It isn't “effect”, after all.

But think about what words like this mean. An impact is something one thing does to another. So is an influence, and so is a role or a contribution. A risk factor is something that changes your risk. All of these describe something happening to {Y} because of {X}. That's an effect, just in disguise.

This is one of the most common ways causal questions get into papers that say they are only about associations. The word lets you think causally while writing as if you weren't.

- [I didn't mean an effect. I meant it in the associational sense.](purpose)
- [Fair. What I want to know is what {X} does to {Y}.](admit)

> Working source: Labrecque, Associations in disguise (draft)

## already | gate | 1,5
### You asked a causal question

Your research question uses the word “{LINK}”. That's a causal word, and you're using it on purpose. You're already ahead of much of the literature, where the same question would be dressed up as an association.

Asking a causal question is only the first step, though. You still have to say exactly which effect you mean, which assumptions you need to estimate it and why you think those assumptions hold. That's the road the rest of this game ends on.

- [Show me the causal road](c1)
- [I'm still worried that causal language claims too much](humility)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)

## predconf | lesson | 4,2
### Confounding is a causal problem

In a prediction model, confounding doesn't matter. You're not trying to estimate what [[vitamin B use||{X}]] does to [[dementia||{Y}]]. You're trying to predict [[who will get dementia||{Y}]] as accurately as possible. A variable that confounds the effect of [[vitamin B use||{X}]] might be a great predictor or a useless one. Either way, its causal role isn't a reason to include it.

If you find yourself choosing variables because of their causal role, to remove confounding, then the question you care about is what [[vitamin B use||{X}]] does to [[dementia||{Y}]]. That's a causal question.

- [So my question is causal](admit)
- [Back to choosing variables for my prediction model](pred1)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)

## descadj | gate | 4,4
### A descriptive question with covariates

[[If your question is, in fact, descriptive and you want to adjust for age, sex, baseline cognition, APOE and education, then you are saying you want to know what difference in dementia risk would be observed if everyone was the same age, sex, baseline cognition, APOE variant and education level. Why do you want to know this specific difference adjusted for these specific covariates? In the real world, people are of different ages, sex, baseline cognition, APOE variant and education, so adjusting for these things describes a world that is very different from our own. It is possible to have covariates in research questions but this is driven by a specific question, not by controlling for confounding. ||If your question is, in fact, descriptive and you want to adjust for {COV}, then you are saying you want to know what difference in {Y} would be observed if everyone had the same values of these variables. Why do you want to know this specific difference adjusted for these specific covariates? In the real world, people differ on these variables, so adjusting for them describes a world that is very different from our own. It is possible to have covariates in research questions but this is driven by a specific question, not by controlling for confounding.]]

Which differences between the groups do you actually want to remove?

- [Only the ones that define the comparison I care about, like age and sex](desc2)
- [All the differences that could explain the {LINK}](admit)

> Source: [Labrecque & Kezios, BMJ 2026](https://doi.org/10.1136/bmj-2025-085749)
