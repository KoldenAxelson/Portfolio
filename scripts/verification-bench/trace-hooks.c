/* trace-hooks.c: record every function entry and exit of a C program as
 * Chrome trace-event JSON, for the Verification Bench viewer
 * (/misc/verification-bench/). Build the program with it, run it, then map:
 *
 *   cc -finstrument-functions -g src/*.c trace-hooks.c -o app   (Linux: add -ldl)
 *   ./app                                   # writes vb-trace.json, or $VB_TRACE
 *   python3 map-treesitter.py . --trace-chrome vb-trace.json --binary ./app --out map.json
 *
 * Names are recorded as offsets into the binary ("0x1139") rather than looked
 * up here, because dladdr only knows exported symbols and would miss every
 * static function. map-treesitter.py --binary resolves the offsets with nm.
 * Single-threaded programs only: there is one stack and no lock. */
#define _GNU_SOURCE
#include <dlfcn.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define NO_TRACE __attribute__((no_instrument_function))

static FILE *out;
static int is_first = 1;
static struct timespec started;

NO_TRACE static double elapsed_us(void) {
  struct timespec t;
  clock_gettime(CLOCK_MONOTONIC, &t);
  return (double)(t.tv_sec - started.tv_sec) * 1e6 + (double)(t.tv_nsec - started.tv_nsec) / 1e3;
}

NO_TRACE static void finish(void) {
  if (!out) return;
  fputs("\n]}\n", out);
  fclose(out);
  out = NULL;
}

NO_TRACE __attribute__((constructor)) static void start(void) {
  const char *path = getenv("VB_TRACE");
  out = fopen(path ? path : "vb-trace.json", "w");
  if (!out) return;
  clock_gettime(CLOCK_MONOTONIC, &started);
  fputs("{\"traceEvents\":[", out);
  atexit(finish);
}

NO_TRACE static void emit(void *fn, const char *phase) {
  if (!out) return;
  Dl_info info;
  uintptr_t offset = (uintptr_t)fn;
  if (dladdr(fn, &info) && info.dli_fbase) offset -= (uintptr_t)info.dli_fbase;
  fprintf(out, "%s\n{\"name\":\"0x%lx\",\"ph\":\"%s\",\"ts\":%.3f,\"pid\":1,\"tid\":1}",
          is_first ? "" : ",", (unsigned long)offset, phase, elapsed_us());
  is_first = 0;
}

NO_TRACE void __cyg_profile_func_enter(void *fn, void *site) { (void)site; emit(fn, "B"); }
NO_TRACE void __cyg_profile_func_exit(void *fn, void *site) { (void)site; emit(fn, "E"); }
